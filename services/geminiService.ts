
import { GoogleGenAI } from "@google/genai";

export const generateConstructionMeme = async () => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-image-preview',
    contents: {
      parts: [
        {
          text: 'A chaotic and surreal internet meme about a website under construction. The style should be "brainrot" aesthetic: high contrast, vibrant neon colors, maybe some motion blur. Features: A Sigma GigaChad wearing a yellow construction helmet, Skibidi toilets as traffic cones, and a cat doing "mewing" while holding a wrench. Include funny floating text like "LOGRO DESBLOQUEADO: OBRA EN OHIO" or "RIZZ EN MANTENIMIENTO". 4k, hyper-detailed, extremely funny and absurd.',
        },
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: "1:1",
        imageSize: "1K"
      }
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return null;
};

export const getConstructionExcuse = async () => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: "Genera una excusa corta, absurda y épica de por qué mi sitio web aún no está listo. Usa lenguaje de la Generación Alpha (Skibidi, Ohio, Sigma, Rizz, Fanum Tax, Mewing). Una sola frase corta que de mucha risa.",
  });
  return response.text;
};
