import { GoogleGenAI, Type } from "@google/genai";

// Initialize the GoogleGenAI client using process.env.API_KEY directly as per guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAIGeneratedJobs = async () => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Generate 5 sample tuition job listings for a mobile app in Dhaka, Bangladesh. USE BENGALI (BANGLA) LANGUAGE for all text fields. Include class (e.g. ৯ম শ্রেণি), subject (e.g. পদার্থবিজ্ঞান), location (e.g. বনানী, ঢাকা), and salary (e.g. ৮০০০ টাকা).",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              class: { type: Type.STRING },
              subjects: { type: Type.ARRAY, items: { type: Type.STRING } },
              salary: { type: Type.STRING },
              location: { type: Type.STRING },
              medium: { type: Type.STRING }
            },
            required: ["id", "title", "class", "subjects", "salary", "location", "medium"]
          }
        }
      }
    });

    const text = response.text;
    return text ? JSON.parse(text) : [];
  } catch (error) {
    console.error("Error fetching AI jobs:", error);
    return [];
  }
};

export const getAITutorSummary = async (university: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Provide a short professional summary in Bengali for a tutor from ${university} who teaches Science subjects.`,
    });
    return response.text || "একজন নিবেদিতপ্রাণ শিক্ষক যার রয়েছে চমৎকার একাডেমিক ব্যাকগ্রাউন্ড।";
  } catch (error) {
    return "একজন নিবেদিতপ্রাণ শিক্ষক যার রয়েছে চমৎকার একাডেমিক ব্যাকগ্রাউন্ড।";
  }
};