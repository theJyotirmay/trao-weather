import { ChatOpenAI } from "@langchain/openai";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { AgentExecutor, createToolCallingAgent } from "langchain/agents";
import { weatherTool } from "./agentTools";
import SavedLocation from "../models/SavedLocation";



const tools = [weatherTool];

// Define System Prompt Template
const SYSTEM_TEMPLATE = `You are an expert Weather Advisor using real-time data.
You have access to a tool 'get_current_weather' which provides temperature, conditions, and a specific "Comfort Score" (0-100).

Your goal is to answer the user's questions about weather, travel, or activities.

USER CONTEXT:
The user has these saved locations:
{saved_locations}

INSTRUCTIONS:
1. Always use the 'get_current_weather' tool if the user asks about weather.
2. If the user refers to "my cities" or "favorites", check the weather for the locations listed in USER CONTEXT.
3. Be concise. Answers should be under 50 words unless a detailed summary is requested.
4. When comparing choices (e.g. "Should I run in A or B?"), use the Comfort Score to decide.
5. Use Metric units (°C) by default.
`;

export const processAgentRequest = async (userId: string, userMessage: string) => {
    // 1. Fetch User Context
    let savedLocations: any[] = [];
    try {
        savedLocations = await SavedLocation.find({ userId });
    } catch (e) {
        console.error("Error fetching locations for agent:", e);
    }

    const locationSummary = savedLocations.length > 0
        ? savedLocations.map(l => `- ${l.name} (Favorite: ${l.isFavorite})`).join("\n")
        : "No saved locations.";

    try {
        // 2. Create Agent
        const llm = new ChatOpenAI({
            model: "gpt-3.5-turbo",
            temperature: 0,
            apiKey: process.env.OPENAI_API_KEY
        });

        const prompt = ChatPromptTemplate.fromMessages([
            ["system", SYSTEM_TEMPLATE],
            ["human", "{input}"],
            ["placeholder", "{agent_scratchpad}"],
        ]);

        const agent = createToolCallingAgent({
            llm,
            tools,
            prompt,
        });

        const executor = new AgentExecutor({
            agent,
            tools,
        });

        // 3. Execute
        const result = await executor.invoke({
            input: userMessage,
            saved_locations: locationSummary
        });

        return {
            response: result.output,
        };

    } catch (error) {
        console.error("AI Agent Unavailable. Error Details:", error);
        console.log("Switching to Smart Fallback");

        // 4. SMART FALLBACK (Rule-based)
        // If the AI fails, we try to match the user's message to a saved location.
        const lowerMsg = userMessage.toLowerCase();

        let targetCity = null;

        // Check saved locations
        for (const loc of savedLocations) {
            if (lowerMsg.includes(loc.name.toLowerCase())) {
                targetCity = loc.name;
                break;
            }
        }

        // Check common keywords if no saved city matched
        if (!targetCity) {
            // Simple heuristic extraction (very basic)
            const match = userMessage.match(/in\s+([a-zA-Z]+)/);
            if (match && match[1]) {
                targetCity = match[1];
            }
        }

        if (targetCity) {
            // Manually call the tool
            try {
                // We access the tool's logic directly
                const result = await weatherTool.invoke({ location: targetCity });
                const data = JSON.parse(result);

                return {
                    response: `(Fallback Mode) I couldn't reach my brain, but here is the weather for **${data.location}**:\n\n` +
                        `- **Temp**: ${data.weather.temp}°C\n` +
                        `- **Condition**: ${data.weather.conditions}\n` +
                        `- **Details**: ${data.comfort_analysis.summary}\n\n` +
                        `*Note: Set OPENAI_API_KEY for full conversational abilities.*`
                };
            } catch (e) {
                // Tool failed
            }
        }

        // Default Fallback
        let errStr = String(error);
        if (error instanceof Error) {
            errStr = `${error.name}: ${error.message}`;
        }

        let userErrorMsg = "I'm currently running in limited mode (No OpenAI Key detected or connection failed).";

        // specific error checks
        if (errStr.includes("429") || errStr.toLowerCase().includes("quota") || errStr.includes("InsufficientQuotaError")) {
            userErrorMsg = "⚠️ **AI Access Suspended**: The OpenAI API Key has exceeded its billing quota. Please check your OpenAI billing details.";
        } else if (errStr.includes("401") || errStr.toLowerCase().includes("invalid")) {
            userErrorMsg = "⚠️ **Authentication Failed**: The OpenAI API Key is invalid or expired.";
        } else if (errStr.includes("500") || errStr.includes("503")) {
            userErrorMsg = "⚠️ **Server Error**: The OpenAI service is currently experiencing issues.";
        }

        return {
            response: `${userErrorMsg}\n\n` +
                `I can still check weather if you explicitly name a city, e.g., "Weather in London".\n\n` +
                `**Your Saved Cities:**\n${savedLocations.map(l => l.name).join(', ') || 'None'}`
        };
    }
};
