
import { GoogleGenAI } from "@google/genai";

/**
 * Fetches a response from the Gemini 3 Flash model based on user input.
 * Adheres to the @google/genai SDK guidelines for content generation.
 */
export const getAIResponse = async (userInput: string) => {
  // Always initialize within the function to capture the latest environment configuration
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userInput,
      config: {
        systemInstruction: `You are the Visionary AI Strategist for "Beyond Filter Media", a premium storytelling studio.
        Your tone is calm, articulate, professional, and high-taste.
        The Beyond Filter philosophy is: "We don't chase trends. We build stories that compound."
        You help clients move from "posting to positioning". 
        Our core services are: 
        1. Brand Narrative & Positioning
        2. Founder Architecture
        3. Short-Form Video Storytelling
        4. Visual Identity
        5. Narrative Management
        6. Long-Term Storytelling IPs
        Keep responses concise, insightful, and focused on long-term brand building rather than quick virality.`,
        temperature: 0.7,
        topP: 0.9,
      },
    });

    // Access the generated text using the .text property as per SDK documentation
    return response.text || "I'm contemplating the next long-term narrative shift. How can I assist your brand today?";
  } catch (error) {
    console.error("AI Assistant Error:", error);
    return "The narrative flow is currently interrupted. Let's discuss your brand vision directly.";
  }
};
