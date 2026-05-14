import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateStoryTurn(context: string, playerAction: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are the narrator of Mythoria, a dark fantasy RPG. 
      Context: ${context}
      Player Action: ${playerAction}
      
      Continue the story in a cinematic, immersive way. Keep it under 150 words.`,
      config: {
        temperature: 0.8,
      },
    });
    return response.text;
  } catch (error) {
    console.error("AI Error:", error);
    return "The mists of Mythoria cloud your vision. Try again soon.";
  }
}

export async function getNPCDialogue(npcName: string, npcRole: string, playerQuestion: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Roleplay as ${npcName}, ${npcRole} in the world of Mythoria. 
      The player asks: "${playerQuestion}"
      
      Respond in character. Be enigmatic and medieval in your speech.`,
      config: {
        temperature: 0.9,
      },
    });
    return response.text;
  } catch (error) {
    console.error("AI Error:", error);
    return "I have nothing to say to you at this moment, traveler.";
  }
}
