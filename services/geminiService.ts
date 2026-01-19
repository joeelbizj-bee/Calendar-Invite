
import { GoogleGenAI, Type } from "@google/genai";

// Initialize the GoogleGenAI client correctly using the named parameter `apiKey`.
// Must use process.env.API_KEY directly as per the guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getReviewResponseSuggestion = async (reviewComment: string) => {
  try {
    // Generate content using gemini-3-flash-preview for basic text tasks.
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Draft a professional, empathetic, and constructive response to this customer review: "${reviewComment}". Ensure the tone is helpful and addresses any concerns raised.`,
      config: {
        systemInstruction: "You are a world-class customer success manager. Your responses are polite, solution-oriented, and maintain brand reputation."
      }
    });
    // Access the generated text content using the .text property (not a method).
    return response.text || "I'm sorry, I couldn't generate a response at this time.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error generating AI response.";
  }
};

export const getTaskOrganizationAdvice = async (tasks: string) => {
  try {
    // Generate content using gemini-3-pro-preview for complex reasoning tasks like organization.
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Organize the following jumbled tasks for a colleague into a prioritized list with estimated durations: ${tasks}`,
      config: {
        systemInstruction: "You are an expert project coordinator. Organize tasks logically, identifying blockers and prioritizing by impact."
      }
    });
    // Access the generated text content using the .text property.
    return response.text || "Could not organize tasks.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error organizing tasks.";
  }
};
