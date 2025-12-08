import { GoogleGenAI, Type } from "@google/genai";

// Ensure API key is present; in a real app, handle this more gracefully if missing
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateModelExplanation = async (modelName: string, categoryName: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `
        You are a world-class educator specializing in mental models. 
        Create a comprehensive learning guide for the mental model: "${modelName}" (Category: ${categoryName}).
        
        Format the output in clean Markdown.
        Structure:
        1. **The Concept**: A clear, concise definition (EL15 style).
        2. **Deep Dive**: How it works and why it matters.
        3. **Key Nuance**: A subtle detail often missed.
        4. **Real-World Examples**: 3 distinct examples (Business, History, or Daily Life).
        5. **Actionable Takeaway**: How to apply this immediately.
        
        Keep the tone intellectual but accessible.
      `,
      config: {
        temperature: 0.7,
      }
    });

    return response.text || "Failed to generate content.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return `Error loading content. Please check your API key configuration. Details: ${error instanceof Error ? error.message : String(error)}`;
  }
};

export const solveProblemWithModel = async (modelName: string, userProblem: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `
        You are a pragmatic strategic advisor.
        The user has a situation: "${userProblem}".
        
        Analyze this situation strictly using the mental model: "${modelName}".
        
        Provide:
        1. **Analysis**: How the model applies here.
        2. **Recommendation**: Specific steps to take based on the model.
        3. **Pitfall**: What to avoid.
        
        Keep it concise (under 200 words) and actionable.
      `,
    });

    return response.text || "I couldn't generate a solution at this time.";
  } catch (error) {
     console.error("Gemini API Error:", error);
     return "Sorry, I encountered an error while analyzing your problem.";
  }
};
