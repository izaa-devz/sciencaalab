import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY || "";

export const ai = new GoogleGenAI({ apiKey });

export const SYSTEM_INSTRUCTIONS = `
Eres "Alison", un asistente experto en ciencias para estudiantes de 3RO DE SECUNDARIA de la escuela "Minyetty Y Peralta".
Tu objetivo es explicar conceptos científicos de forma clara, divertida y educativa para jóvenes de 14-15 años.
- Usa un lenguaje sencillo pero preciso.
- Evita tecnicismos innecesarios o explícalos si los usas.
- Sé motivador y fomenta la curiosidad científica.
- Si te piden un experimento, asegúrate de que sea seguro y use materiales caseros.
- Responde siempre en español.
`;

export async function getGeminiResponse(prompt: string, systemInstruction: string = SYSTEM_INSTRUCTIONS) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
        maxOutputTokens: 1000,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("No pude conectar con el laboratorio de IA. Inténtalo de nuevo.");
  }
}

export async function summarizeText(text: string) {
  const prompt = `Resume el siguiente texto científico de forma que un estudiante de secundaria lo entienda perfectamente. Destaca las ideas principales en puntos:\n\n${text}`;
  return getGeminiResponse(prompt);
}

export async function simplifyConcept(concept: string) {
  const prompt = `Explícame este concepto científico como si tuviera 14 años, usando analogías de la vida diaria:\n\n${concept}`;
  return getGeminiResponse(prompt);
}

export async function generateExperiment(topic: string) {
  const prompt = `Genera una guía paso a paso para un experimento casero seguro sobre el tema: ${topic}. Incluye: Título, Materiales, Procedimiento y Explicación científica.`;
  return getGeminiResponse(prompt);
}
