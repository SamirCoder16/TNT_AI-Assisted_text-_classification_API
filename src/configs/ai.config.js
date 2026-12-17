import "dotenv/config";
import { GoogleGenerativeAI } from "@google/generative-ai";

if (!process.env.GEMINI_API_KEY) {
  throw new Error("Please set the GEMINI_API_KEY environment variable.");
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const AI_CONFIG = {
  modelName: process.env.GEMINI_MODEL || "gemini-2.5-flash",
  allowedCategories: ["Complaint", "Query", "Feedback", "Other"],
  generationConfig: {
    temperature: 0.1, // This controls the randomness of the output. Lower values make the output more deterministic.
    responseMimeType: "application/json", // This specifies the desired format of the output. In this case, we want the output to be in JSON format.
  },
};

export const getAIModel = () => {
  return genAI.getGenerativeModel({
    model: AI_CONFIG.modelName,
    generationConfig: AI_CONFIG.generationConfig,
  });
};
