import { GoogleGenAI, Type } from "@google/genai";
import { Mentor } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function polishBio(currentBio: string, name: string, skills: string[]): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a professional profile editor for a mentorship marketplace. 
      Improve this mentor bio to be more engaging, professional, and clear. 
      Keep it concise (max 3 sentences).
      Name: ${name}
      Skills: ${skills.join(", ")}
      Current Bio: ${currentBio}`,
      config: {
        systemInstruction: "You only output the improved bio text, nothing else."
      }
    });

    return response.text || currentBio;
  } catch (error) {
    console.error("Error polishing bio:", error);
    return currentBio;
  }
}

export async function getSmartRecommendations(query: string, mentors: Mentor[]): Promise<string[]> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Based on the user search query "${query}", return a JSON array of mentor IDs from the following list that best match the user's intent. Rank them by relevance.
      Mentors: ${JSON.stringify(mentors.map(m => ({ id: m.id, name: m.name, skills: m.skills, title: m.title })))}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });

    const recommendedIds = JSON.parse(response.text || "[]");
    return recommendedIds;
  } catch (error) {
    console.error("Error getting recommendations:", error);
    return mentors.map(m => m.id);
  }
}
