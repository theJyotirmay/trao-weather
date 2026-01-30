# WeatherAI 🌤️

**WeatherAI** is a next-generation intelligent weather dashboard designed for professionals and enthusiasts who need more than just raw data. By combining real-time meteorological data with advanced AI analysis, WeatherAI provides actionable insights, a unique "Comfort Score," and a personalized AI Weather Advisor.

![Project Banner](/client/public/tw-logo.png)

## 🚀 Key Features

### 🧠 AI Weather Advisor
- **Context-Aware**: The AI knows your saved locations and preferences.
- **Natural Language Queries**: Ask questions like "Is it good for running in London right now?" or "Compare the weather in Paris and New York."
- **Real-Time Data**: Unlike standard chatbots, our AI Agent fetches live weather data to answer your questions accurately.

### 📊 Advanced Analytics
- **Comfort Score**: A proprietary 0-100 metric that evaluates outdoor comfort based on temperature, humidity, wind speed, and UV index.
- **Dynamic Forecasting**: View 24-hour and 7-day forecasts with interactive visualizations.
- **Multi-Location Tracking**: Save and monitor multiple cities in your personalized dashboard.

### 🔒 Enterprise-Grade Security
- **Secure Authentication**: Built with JWT and `HttpOnly` cookies to prevent XSS attacks.
- **Data Isolation**: Strict multi-tenancy ensures user data is private and secure.
- **Proxy Architecture**: All API keys (OpenAI, WeatherAPI) are secured on the backend, never exposed to the client.

---

## 🛠️ Technology Stack

**Frontend**
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Lucide Icons
- **State Management**: React Context + Hooks

**Backend**
- **Runtime**: Node.js + Express
- **Database**: MongoDB + Mongoose
- **AI Engine**: LangChain + OpenAI GPT-4o/3.5-Turbo
- **Caching**: MongoDB TTL Indexes (15-min cache for optimized API usage)

---

## 🏗️ Architecture

WeatherAI follows a robust **Client-Server** architecture to ensure scalability and security.

### 1. Client (`/client`)
The frontend is a modern Next.js application that prioritizes performance and user experience (UX). It features a responsive design with a "Glassmorphism" aesthetic, dark mode support, and smooth animations.

### 2. Server (`/server`)
The backend is a RESTful API that handles all business logic:
- **Auth Middleware**: Verifies user sessions and protects private routes.
- **Weather Service**: Aggregates data from external providers and calculates the Comfort Score.
- **Agent Service**: A specialized LangChain agent that interprets user intent and executes tools.

---

## ⚡ Getting Started

Follow these steps to set up the project locally.

### Prerequisites
- Node.js 18+
- MongoDB Database (Local or Atlas URI)
- OpenAI API Key
- WeatherAPI.com Key

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/weather-ai.git
   cd weather-ai
   ```

2. **Setup Backend**
   ```bash
   cd server
   npm install
   
   # Create a .env file
   cp .env.example .env
   # Update .env with your keys (MONGO_URI, OPENAI_API_KEY, WEATHER_API_KEY)
   
   npm run dev
   ```

3. **Setup Frontend**
   ```bash
   cd ../client
   npm install
   npm run dev
   ```

4. **Access the App**
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧪 Technical Highlights (For Evaluators)

- **Caching Strategy**: To minimize API costs and improve latency, weather data is cached in MongoDB for 15 minutes. This creates a "stale-while-revalidate" effect where users get instant data.
- **AI Tool Calling**: The Agent doesn't just "chat." It uses function calling to structurally request weather data from our internal API, ensuring the LLM relies on facts, not hallucinations.
- **Responsive Design**: The UI is fully fluid, moving from a multi-column dashboard on desktop to a stack layout on mobile without losing functionality.
