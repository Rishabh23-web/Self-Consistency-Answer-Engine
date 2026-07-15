import { GoogleGenAI } from '@google/genai';
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

export async function promptToGemini(prompt) {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: `${prompt} give output in a clean format , do not answer in robotic manner , give answer in easy to read manner`,
  });
  const resultText = response.text || response.candidates?.[0]?.content?.parts?.[0]?.text;
  console.log("Gemini Finished!!")
  return resultText;
}
