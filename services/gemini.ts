
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";

// Always use process.env.API_KEY directly as per guidelines.
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY as string });

/**
 * Generates an exam simulation based on subject and difficulty.
 */
export const generateExamSimulation = async (subject: string, difficulty: string): Promise<string> => {
  const ai = getAI();
  const prompt = `Actúa como un profesor experto. Genera un simulacro de examen sobre "${subject}" con un nivel de dificultad "${difficulty}". 
  Incluye 5 preguntas de opción múltiple con sus respuestas correctas al final. Formatea todo de manera clara y educativa.`;
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      temperature: 0.7,
    }
  });
  
  // Directly access .text property as per guidelines
  return response.text || "No se pudo generar el examen. Inténtalo de nuevo.";
};

/**
 * Generates practice exercises for a specific section.
 */
export const generatePracticeSection = async (topic: string): Promise<string> => {
  const ai = getAI();
  const prompt = `Genera una serie de ejercicios rápidos y conceptos clave para practicar la sección de: "${topic}". 
  Proporciona explicaciones breves y 3 retos prácticos para el estudiante.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
  });

  // Directly access .text property as per guidelines
  return response.text || "No se pudo generar la práctica.";
};

/**
 * Starts a chat session for reading comprehension and study techniques.
 */
export const startReadingStudyChat = () => {
  const ai = getAI();
  return ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: {
      systemInstruction: `Eres un tutor experto en Comprensión Lectora y Técnicas de Estudio. 
      Tu objetivo es ayudar al usuario a analizar textos, resumirlos y extraer ideas principales. 
      Si el usuario te da un texto, resúmelo y hazle 3 preguntas de comprensión para evaluar su aprendizaje.`,
    },
  });
};

// Fix: Added missing export for LoveLetter component
/**
 * Generates a love letter based on target, tone, and context.
 */
export const generateLoveLetter = async (target: string, tone: string, context: string): Promise<string> => {
  const ai = getAI();
  const prompt = `Escribe una carta de amor para ${target}. El tono debe ser ${tone}. Contexto adicional: ${context}.`;
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
  });
  
  return response.text || "Lo siento, no pude escribir la carta en este momento.";
};

// Fix: Added missing export for DreamVisualizer component
/**
 * Visualizes a dream or memory using image generation.
 */
export const visualizeDream = async (description: string): Promise<string> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          text: `A beautiful artistic and atmospheric visualization of this special memory: ${description}`,
        },
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: "1:1"
      }
    }
  });
  
  // Iterate through parts to find the image part as per guidelines
  if (response.candidates?.[0]?.content?.parts) {
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        const base64Data = part.inlineData.data;
        return `data:image/png;base64,${base64Data}`;
      }
    }
  }
  
  throw new Error("No se pudo generar la imagen.");
};

// Fix: Added missing export for AICompanion component
/**
 * Starts a chat session with an empathetic AI companion.
 */
export const startAIChat = () => {
  const ai = getAI();
  return ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: {
      systemInstruction: 'Eres un compañero empático, amable y cercano llamado ILYNM. Tu objetivo es escuchar, apoyar emocionalmente y conversar de manera natural con el usuario.',
    },
  });
};
