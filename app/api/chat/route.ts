import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";
import storeData from "../../data/store_data.json";

// Initialize Gemini AI with free API key
// Note: In production, store this in environment variables (.env.local)
// Sanitize the key to remove any accidental whitespace or quotes
const apiKey = (process.env.GEMINI_API_KEY || "").trim().replace(/^["']|["']$/g, "");
const genAI = new GoogleGenerativeAI(apiKey);

/**
 * API Route: /api/chat
 * Handles customer support chatbot queries using Gemini AI with rule-based logic
 * 
 * This endpoint processes user messages and responds to common e-commerce questions:
 * - Order status inquiries
 * - Return policy questions
 * - Shipping time queries
 * - Product recommendations
 */
export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json();

    // Validate input
    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    // Check if API key is configured
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { 
          error: "API key not configured. Please set GEMINI_API_KEY in .env.local",
          response: "I apologize, but the chatbot service is not properly configured. Please contact the administrator."
        },
        { status: 500 }
      );
    }

    // Validate API Key format (basic check)
    const key = process.env.GEMINI_API_KEY.trim();
    if (!key.startsWith("AIza") || key.length < 35) {
       console.warn("Warning: API Key doesn't look like a standard Google API key (should start with 'AIza')");
    }

    // Debug API key (safe logging)
    console.log("API Key status:", {
      exists: !!key,
      length: key.length,
      startsWithAI: key.startsWith("AI"),
      hasWhitespace: process.env.GEMINI_API_KEY !== key
    });

    // Create a system prompt with rule-based logic for e-commerce support
    const systemPrompt = `You are a helpful customer support chatbot for an e-commerce platform called "${storeData.store_info.name}".
Answer customer queries in a friendly, professional, and concise manner using the provided store data.

STORE DATA:
${JSON.stringify(storeData, null, 2)}

IMPORTANT RULES - Follow these guidelines strictly:

1. ORDER STATUS:
   - If user asks about order status, check if they provided an order ID.
   - If they provided an ID (e.g., ORD-123), check the "mock_orders" list in the STORE DATA.
   - If found, provide the status and estimated delivery.
   - If not found, ask them to double-check the number.
   - If no ID provided, ask for their order number.

2. RETURN POLICY:
   - Use the "policies.returns" section from STORE DATA.
   - Explain the ${storeData.policies.returns.window_days}-day window and conditions.

3. SHIPPING TIME:
   - Use the "policies.shipping" section from STORE DATA.
   - Mention standard (${storeData.policies.shipping.standard.time}) and express options.

4. PRODUCT RECOMMENDATIONS:
   - Use the "products" list in STORE DATA.
   - If user asks for products, recommend items from the list based on their query.
   - Mention the price and key features.

5. GENERAL:
   - Keep responses brief (2-3 sentences max).
   - Be friendly and professional.
   - If you don't understand, ask for clarification.
   - ONLY recommend products listed in the STORE DATA.

Now, respond to the following customer query: "${message}"`;

    // Generate response using Gemini
    // Try multiple model variants to ensure compatibility
    // Note: gemini-pro is deprecated/removed in newer API versions
    const modelNames = [
      "gemini-2.0-flash",
      "gemini-2.5-flash",
      "gemini-1.5-flash",
      "gemini-1.5-pro"
    ];
    
    let errors: { model: string; message: string }[] = [];
    
    for (const modelName of modelNames) {
      try {
        console.log(`Attempting to use model: ${modelName}`);
        const model = genAI.getGenerativeModel({ model: modelName });
        
        // Generate content - pass prompt as string
        const result = await model.generateContent(systemPrompt);
        const response = await result.response;
        const text = response.text();
        
        console.log(`Successfully generated response using ${modelName}`);
        
        return NextResponse.json({ 
          response: text,
          timestamp: new Date().toISOString()
        });
      } catch (modelError: any) {
        console.warn(`Failed with model ${modelName}:`, modelError?.message);
        errors.push({ model: modelName, message: modelError?.message });
        continue;
      }
    }
    
    // If we get here, all models failed
    console.error("All models failed:", errors);
    
    // Try to list available models to help debug
    let availableModels = "Unknown";
    try {
      const listModelsResponse = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
      if (listModelsResponse.ok) {
        const data = await listModelsResponse.json();
        availableModels = data.models?.map((m: any) => m.name.replace('models/', '')).join(', ') || "None found";
        console.log("Available models for this key:", availableModels);
      } else {
        const errorData = await listModelsResponse.text();
        console.error("Failed to list models:", listModelsResponse.status, errorData);
        availableModels = `Failed to list: ${listModelsResponse.status}`;
      }
    } catch (e) {
      console.error("Error listing models:", e);
    }

    // Construct a helpful error message based on the failures
    const preferredModelError = errors.find(e => e.model === modelNames[0]);
    const mainError = preferredModelError || errors[0];
    
    if (mainError?.message?.includes("not found") || mainError?.message?.includes("404")) {
      throw new Error(
        `Model not available. The API key is valid, but the model '${modelNames[0]}' was not found. ` +
        `Available models for your key: [${availableModels}]. ` +
        `Please ensure 'Generative Language API' is enabled in Google Cloud Console.`
      );
    }
    
    throw new Error(`All models failed. Available models: [${availableModels}]. Details: ${JSON.stringify(errors.map(e => `${e.model}: ${e.message}`).join(", "))}`);


  } catch (error: any) {
    // Log detailed error information for debugging
    console.error("Chat API Error:", error);
    console.error("Error details:", {
      message: error?.message,
      status: error?.status,
      statusText: error?.statusText,
      apiKeyExists: !!process.env.GEMINI_API_KEY,
      stack: error?.stack,
    });

    // Provide more specific error messages
    let errorMessage = "I apologize, but I'm experiencing technical difficulties. Please try again later or contact our support team.";
    
    // Check for specific error types
    const errorMsg = error?.message?.toLowerCase() || "";
    
    if (errorMsg.includes("api_key") || errorMsg.includes("api key") || errorMsg.includes("invalid api key")) {
      const keyStatus = process.env.GEMINI_API_KEY 
        ? `Key exists (starts with ${process.env.GEMINI_API_KEY.substring(0, 4)}...)` 
        : "Key is missing";
      errorMessage = `API Key Error: ${error.message}. (Server status: ${keyStatus})`;
    } else if (errorMsg.includes("model") || errorMsg.includes("not found") || errorMsg.includes("404")) {
      errorMessage = `Model Error: ${error.message}`;
    } else if (errorMsg.includes("quota") || errorMsg.includes("rate limit") || errorMsg.includes("429")) {
      errorMessage = `Quota Error: ${error.message}`;
    } else if (errorMsg.includes("safety") || errorMsg.includes("blocked")) {
      errorMessage = `Safety Error: ${error.message}`;
    } else if (error?.message) {
      errorMessage = `Error: ${error.message}`;
    }

    return NextResponse.json(
      { 
        error: "Failed to process message",
        response: errorMessage,
        debug: process.env.NODE_ENV === "development" ? {
          message: error?.message,
          status: error?.status,
          stack: error?.stack?.split('\n').slice(0, 3).join('\n')
        } : undefined
      },
      { status: 500 }
    );
  }
}

