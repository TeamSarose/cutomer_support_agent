# Quick Setup Guide

## Step 1: Get Your Gemini API Key (Free)

1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Click **"Create API Key"**
4. Select **"Create API key in new project"** (recommended)
5. Copy the generated API key

**Important:** If you use an existing Google Cloud project, ensure the **Generative Language API** is enabled in the [Google Cloud Console](https://console.cloud.google.com/apis/library/generativelanguage.googleapis.com).

## Step 2: Configure Environment Variables

1. Create a file named `.env.local` in the root directory
2. Add your API key:
   ```
   GEMINI_API_KEY=your_api_key_here
   ```

## Step 3: Install Dependencies

```bash
npm install
```

## Step 4: Run the Development Server

```bash
npm run dev
```

## Step 5: Open in Browser

Navigate to: http://localhost:3000

## Testing the Chatbot

Try asking questions like:
- "What is your return policy?"
- "How long does shipping take?"
- "Can you check my order status?"
- "I need product recommendations"

## Troubleshooting

**Error: "API key not configured"**
- Make sure you created `.env.local` (not `.env`)
- Restart the dev server after adding the API key
- Check that the API key is correct (no extra spaces)

**Error: "Failed to process message"**
- Check your internet connection
- Verify your Gemini API key is valid
- Check the browser console for detailed error messages

