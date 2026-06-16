import { createAdminClient } from '../supabase/server';

/**
 * هێنانی وانەکانی پێشوو بۆ ئەوەی AI لێیانەوە فێر بێت و هەڵەکانی پێشوو دووبارە نەکاتەوە
 */
export async function getActiveLessons(): Promise<string> {
  try {
    const supabase = createAdminClient();
    
    // هێنانی ئەو وانانەی کە زۆرترین جار دووبارە بوونەتەوە یان تازەن
    const { data, error } = actionFetchLessons(supabase);
    
    if (error || !data || data.length === 0) return '';

    const lessons = data.map((l: any, index: number) => 
      `${index + 1}. [${l.lesson_type}] ${l.lesson_content}`
    ).join('\n');

    return `
[تێبینی گرنگ لە هەڵەکانی ڕابردووەوە - دەبێت جێبەجێ بکرێن]
پێشتر ئەم هەڵانە لەلایەن خاوەن کارەوە کراون، تکایە ڕەچاویان بکە لە شیکردنەوەکەت و بە توندی ئاگاداری بدە ئەگەر دووبارە بوونەوە:
${lessons}
`;
  } catch (e) {
    return '';
  }
}

async function actionFetchLessons(supabase: any) {
  return await supabase
    .from('learning_lessons')
    .select('lesson_type, lesson_content')
    .eq('is_applied', true) // ئەو وانانەی کە خاوەن کار پەسەندی کردوون بۆ فێربوون
    .order('created_at', { ascending: false })
    .limit(10);
}

/**
 * تۆمارکردنی وانەی نوێ بە شێوەیەکی ئۆتۆماتیکی
 * هەرکاتێک AI هەڵەیەک دەدۆزێتەوە، دەیکات بە وانەیەکی نوێ بۆ داهاتوو
 */
export async function autoGenerateLesson(analysisId: string, errorDescription: string, tip: string) {
  try {
    const supabase = createAdminClient();
    
    // کاتێک هەڵەیەکی کوشندە دەکرێت، ڕاستەوخۆ دەبێتە وانەیەک بۆ مێشکی AI
    await supabase.from('learning_lessons').insert({
      analysis_id: analysisId,
      lesson_type: 'error_correction',
      lesson_content: `هەڵەی پێشوو: ${errorDescription} -> ڕاستکردنەوە: ${tip}`,
      is_applied: true // ڕاستەوخۆ جێبەجێ دەکرێت بۆ ئەوەی لە گفتوگۆی داهاتوودا زیرەکتر بێت
    });
    
  } catch (e) {
    console.error('Failed to save lesson', e);
  }
}
