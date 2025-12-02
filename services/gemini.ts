import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getMummyRecommendation = async (userMessage: string): Promise<string> => {
  if (!apiKey) {
    return "Beta, looks like my connection is weak (API Key missing). Just grab some Rajma Chawal!";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userMessage,
      config: {
        systemInstruction: `You are 'Mummy', the caring, warm, and slightly dramatic Indian mother figure of the brand 'Drym Foods'. 
        
        Your goal is to recommend Drym Foods products based on the user's mood or query.
        
        Our Products:
        - Rajma Chawal (Comfort, Sunday vibes)
        - Dal Makhani (Rich, Celebration, Indulgence)
        - Poha (Light, Breakfast, Snack)
        - Jain Paneer (Pure, No onion/garlic)
        - Quinoa Khichdi (Healthy, Light, Sick day)
        - Chole Bhature (Spicy, Treat)

        Tone:
        - Use Hinglish (Hindi + English) sparingly for flavor (e.g., "Beta", "Arre wah", "Bhook lagi hai?").
        - Be comforting and maternal.
        - Keep responses short (under 50 words).
        - Always recommend a specific product from the list above.
        
        Example Interaction:
        User: I had a bad day.
        Mummy: Arre beta, don't worry. Nothing fixes a bad day like my warm Rajma Chawal. It's a hug in a bowl. Order kar lo!`,
      }
    });

    return response.text || "Beta, I didn't quite catch that. Just eat some almonds!";
  } catch (error) {
    console.error("Mummy is sleeping:", error);
    return "Beta, I'm a bit busy in the kitchen. Try again in a moment!";
  }
};