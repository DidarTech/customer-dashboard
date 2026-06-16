import { GoogleGenerativeAI } from '@google/generative-ai';
import { SYSTEM_PROMPT } from './system-prompt';
import { AIJsonResponse, Message } from '@/types';
import { getActiveLessons, autoGenerateLesson } from '../learning-loop/feedback-collector';

// ئامادەکردنی مۆدێلەکە بە API Key
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
const model = genAI.getGenerativeModel({ 
  model: 'gemini-2.0-flash',
  generationConfig: {
    responseMimeType: 'application/json', // دڵنیابوونەوە کە تەنها JSON دەگەڕێنێتەوە
  }
});

/**
 * فەنکشنی سەرەکی بۆ شیکردنەوەی گفتوگۆ
 * @param messages لیستی نامەکانی نێوان کڕیار و خاوەن کار
 * @param context زانیاری زیادە لە فایلەکانەوە ئەگەر هەبێت (RAG context)
 * @returns AIJsonResponse
 */
export async function analyzeConversation(messages: Message[], context: string = ''): Promise<AIJsonResponse> {
  try {
    // هێنانی وانەکانی ڕابردوو بۆ ئەوەی AI لێیانەوە فێر بێت
    const pastLessons = await getActiveLessons();

    // ڕێکخستنی نامەکان بە فۆرماتێکی ئاسان بۆ AI
    const formattedHistory = messages.map(m => 
      `[${m.created_at}] ${m.sender_role.toUpperCase()}: ${m.content || '(بینراویەکی ناردووە)'}`
    ).join('\n\n');

    // دروستکردنی داواکارییەکە (Prompt)
    const prompt = `
${pastLessons}

[زانیاری ناوخۆیی لە فایلەکانی بنکەی زانیاری]
${context || 'هیچ زانیارییەکی ناوخۆیی نەدۆزرایەوە بۆ ئەم گفتوگۆیە.'}

[دەقی گفتوگۆکە]
${formattedHistory}

تکایە بەپێی ڕێنماییەکان شیکردنەوەیەکی تەواو بکە و ئەنجامەکە بە فۆرماتی JSON بدەرەوە.
    `;

    // ناردن بۆ Gemini
    const result = await model.generateContent([
      { text: SYSTEM_PROMPT },
      { text: prompt }
    ]);

    const responseText = result.response.text();
    
    // گۆڕینی وەڵامەکە بۆ داتای بەکارهاتوو
    const jsonResponse: AIJsonResponse = JSON.parse(responseText);
    
    return jsonResponse;
  } catch (error) {
    console.error('AI Analysis Failed:', error);
    throw new Error('شیکردنەوەی AI سەرکەوتوو نەبوو. تکایە هەوڵبدەرەوە.');
  }
}
