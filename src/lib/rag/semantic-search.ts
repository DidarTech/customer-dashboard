import { GoogleGenerativeAI } from '@google/generative-ai';
import { createAdminClient } from '../supabase/server';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

/**
 * ئەم فەنکشنە بۆ دروستکردنی ڤێکتۆر (Embeddings)ە لە دەق.
 * واتە دەقەکە دەگۆڕێت بۆ زنجیرەیەک ژمارە تا دواتر ئاسانتر لەناو فایلەکاندا بگەڕێت بۆ نرخ و زانیاری.
 */
export async function generateEmbedding(text: string): Promise<number[]> {
  try {
    const model = genAI.getGenerativeModel({ model: "text-embedding-004" });
    const result = await model.embedContent(text);
    return result.embedding.values;
  } catch (error) {
    console.error('هەڵە لە دروستکردنی ڤێکتۆر:', error);
    throw error;
  }
}

/**
 * گەڕان بەناو فایلەکانی بنکەی زانیاری (Semantic Search)
 * ئەمە بەکاردێت پێش ئەوەی AI بڕیار بدات خاوەن کارەکە هەڵەیە یان ڕاستە.
 */
export async function searchKnowledgeBase(query: string, matchCount: number = 3): Promise<string> {
  try {
    const supabase = createAdminClient();
    
    // ١. گۆڕینی پرسیارەکە بۆ ڤێکتۆر
    const queryEmbedding = await generateEmbedding(query);
    
    // ٢. بانگکردنی فەنکشنی ناو PostgreSQL (کە پێویستە لە داتابەیسەکە دروستی بکەین بۆ pgvector)
    const { data, error } = await supabase.rpc('match_documents', {
      query_embedding: queryEmbedding,
      match_threshold: 0.7, // ڕێژەی لێکچوون (٧٠٪ بەرەو سەرەوە)
      match_count: matchCount
    });

    if (error) {
      console.error('هەڵە لە گەڕانی داتابەیس:', error);
      return '';
    }

    if (!data || data.length === 0) {
      return '';
    }

    // ٣. ئامادەکردنی دەرەنجامەکان وەک Context بۆ ئەوەی بدرێت بە Gemini
    const contextLines = data.map((item: any) => 
      `فایل: ${item.file_name} | بەش: ${item.section_title || 'گشتی'}\nناوەڕۆک: ${item.chunk_text}`
    );

    return contextLines.join('\n\n---\n\n');
  } catch (error) {
    console.error('هەڵە لە سێرچکردن:', error);
    return '';
  }
}
