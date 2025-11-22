# Troubleshooting Guide

## Error: "models/gemini-1.5-pro is not found for API version v1beta"

This error means your API key doesn't have access to the requested model. Here's how to fix it:

### Solution 1: Enable Generative Language API

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Select your project (or create one)
3. Navigate to **APIs & Services** → **Library**
4. Search for **"Generative Language API"**
5. Click on it and press **Enable**

### Solution 2: Verify API Key Permissions

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Navigate to **APIs & Services** → **Credentials**
3. Find your API key
4. Click **Edit**
5. Under **API restrictions**, make sure **Generative Language API** is allowed
6. Or set it to **Don't restrict key** (for testing)

### Solution 3: Get a New API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Make sure you're signed in with the correct Google account
3. Delete the old API key if needed
4. Create a new API key
5. Update your `.env.local` file with the new key

### Solution 4: Check Available Models

The chatbot automatically tries the following models in order:
1. `gemini-2.0-flash` (Newest, fast)
2. `gemini-2.5-flash`
3. `gemini-1.5-flash` (Standard)
4. `gemini-1.5-pro`

If all fail, ensure the "Generative Language API" is enabled in your Google Cloud Console.

### Solution 5: Verify API Key Format

Make sure your `.env.local` file has:
```
GEMINI_API_KEY=AIzaSy... (your actual key, no quotes, no spaces)
```

### After Making Changes

1. **Restart your dev server** (stop with Ctrl+C, then `npm run dev`)
2. **Clear browser cache** or do a hard refresh (Ctrl+Shift+R)
3. **Try the chat again**

### Still Not Working?

Check the terminal/console for the exact error message. The updated code will show more detailed error information to help diagnose the issue.

