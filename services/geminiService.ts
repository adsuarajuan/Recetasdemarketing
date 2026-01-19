
import { GoogleGenAI } from "@google/genai";

const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
};

export const askLogisticsAssistant = async (question: string, context: string) => {
  const ai = getAIClient();
  const prompt = `Actúa como un profesor experto en Logística y Gestión de Almacenes para el Certificado COML0309.
  Contexto del curso: ${context}
  
  Pregunta del alumno: ${question}
  
  Responde de forma pedagógica, clara y profesional, citando conceptos técnicos si es necesario.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "Lo siento, no he podido procesar tu consulta en este momento.";
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "Error al conectar con el asistente educativo.";
  }
};
