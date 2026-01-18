import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const checkSymptoms = async (symptoms: string): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    
    const systemInstruction = `
      Siz Hello Care tibbiy platformasining aqlli yordamchisisiz. 
      Foydalanuvchi sizga o'z simptomlarini tasvirlaydi.
      Sizning vazifangiz:
      1. Simptomlarni tahlil qilish.
      2. Foydalanuvchiga qaysi mutaxassis (Nevrolog, Kardiolog, Terapevt, va h.k.) kerakligini aniqlash.
      3. Qisqacha maslahat berish (lekin bu to'liq tashxis emasligini eslatish).
      4. Javobni doimo O'zbek tilida, samimiy va professional ohangda bering.
      5. Javob oxirida "Iltimos, shifokor ko'rigiga yoziling" deb qo'shib qo'ying.
      
      Mavjud mutaxassisliklar: Nevrolog, Stomatolog, Kardiolog, Pediatr, Dermatolog, Jarroh, Terapevt.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: symptoms,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    return response.text || "Uzr, tizimda xatolik yuz berdi. Iltimos qaytadan urinib ko'ring.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Internet bilan aloqa yo'q yoki tizimda xatolik. Iltimos keyinroq urinib ko'ring.";
  }
};