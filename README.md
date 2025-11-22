# Customer Support Chatbot - E-Commerce Platform

A simple, AI-powered customer support chatbot built with Next.js and Google Gemini AI. This chatbot helps customers with common e-commerce queries like order status, return policy, shipping times, and product recommendations.

## Features

- 🤖 **AI-Powered Responses**: Uses Google Gemini AI for intelligent, context-aware responses
- 💬 **Clean Chat Interface**: Simple and intuitive chat UI
- 📦 **E-Commerce Support**: Handles order status, returns, shipping, and product recommendations
- 🎯 **Rule-Based Logic**: Structured responses following predefined business rules
- ⚡ **Fast & Responsive**: Built with Next.js 16 and React 19
- 🎨 **Modern UI**: Beautiful, clean design with Tailwind CSS

## Tech Stack

- **Framework**: Next.js 16
- **Language**: TypeScript
- **AI/LLM**: Google Gemini AI (Free tier)
- **Styling**: Tailwind CSS
- **Runtime**: Node.js

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Google Gemini API key (free from [Google AI Studio](https://makersuite.google.com/app/apikey))

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd customer_support_chatbot
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Copy `.env.example` to `.env.local`
   ```bash
   cp .env.example .env.local
   ```
   - Open `.env.local` and add your Gemini API key:
   ```
   GEMINI_API_KEY=your_actual_api_key_here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   - Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
customer_support_chatbot/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts          # API endpoint for chatbot
│   ├── components/
│   │   └── ChatBot.tsx           # Main chat UI component
│   ├── layout.tsx                 # Root layout
│   ├── page.tsx                   # Home page
│   └── globals.css                # Global styles
├── .env.example                   # Environment variables template
├── package.json                   # Dependencies
└── README.md                      # This file
```

## How It Works

1. **User Input**: User types a message in the chat interface
2. **API Call**: Frontend sends the message to `/api/chat` endpoint
3. **AI Processing**: The API route uses Gemini AI with rule-based prompts to generate appropriate responses
4. **Response**: The bot's response is displayed in the chat interface

## Supported Queries

The chatbot can handle:

- **Order Status**: Track orders, check delivery status
- **Return Policy**: Information about returns, refunds, exchanges
- **Shipping Times**: Delivery options and estimated arrival times
- **Product Recommendations**: Personalized product suggestions

## API Route Details

The `/api/chat` route (`app/api/chat/route.ts`) processes messages using:
- Google Gemini AI models (automatically selects best available: `gemini-2.0-flash`, `gemini-1.5-flash`, etc.)
- Rule-based system prompts for consistent responses
- Error handling for API failures

## Configuration

### Getting a Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key and add it to `.env.local`

## Development

- **Development Server**: `npm run dev`
- **Build**: `npm run build`
- **Production**: `npm start`
- **Lint**: `npm run lint`

## Notes for Viva/Presentation

- The project uses **rule-based logic** with AI assistance (not pure ML)
- All code is **well-commented** for easy understanding
- The architecture is **simple and clear**: Frontend → API Route → Gemini AI
- The chatbot follows **structured business rules** for consistent responses
- Error handling is implemented for robustness

## License

This project is created for educational purposes (university mini project).

## Support

For issues or questions, please check:
- Next.js Documentation: https://nextjs.org/docs
- Gemini AI Documentation: https://ai.google.dev/docs
