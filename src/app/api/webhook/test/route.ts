import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/server';
import { analyzeConversation } from '@/lib/ai-engine/analyzer';

// ئەمە تەنها بۆ تاقیکردنەوەیە کە ڕاستەوخۆ شیکردنەوە دەکات
export async function POST(request: Request) {
  try {
    const { conversationId } = await request.json();

    if (!conversationId) {
      return new NextResponse('Conversation ID is required', { status: 400 });
    }

    const supabase = createAdminClient();

    // هێنانی کۆتا نامەکانی گفتوگۆکە
    const { data: recentMessages, error } = await supabase
      .from('messages')
      .select('*')
      .eq('conversation_id', conversationId)
      .order('created_at', { ascending: true })
      .limit(10);

    if (error || !recentMessages || recentMessages.length === 0) {
      return new NextResponse('No messages found', { status: 404 });
    }

    // لێرەدا دەکرێت سێرچی ناو فایلەکان بکرێت
    const searchContext = "تاقیکردنەوەی بنکەی زانیاری..."; 

    // ناردن بۆ AI
    const aiAnalysis = await analyzeConversation(recentMessages, searchContext);

    // تۆمارکردنی دەرەنجامەکە لە داتابەیس
    await supabase.from('ai_analysis_logs').insert({
      conversation_id: conversationId,
      message_id: recentMessages[recentMessages.length - 1].id,
      client_sentiment: aiAnalysis.client_sentiment,
      client_intent: aiAnalysis.client_intent,
      owner_reply_accuracy: aiAnalysis.owner_reply_accuracy,
      is_owner_reply_accurate: aiAnalysis.owner_reply_accuracy >= 7,
      detected_errors: aiAnalysis.detected_errors,
      suggested_reply: aiAnalysis.suggested_reply,
      sales_improvement_tip: aiAnalysis.sales_improvement_tip,
      lost_sale_reason: aiAnalysis.lost_sale_reason,
      conversation_summary: aiAnalysis.conversation_summary,
      extracted_entities: aiAnalysis.extracted_entities,
      database_references: aiAnalysis.database_references,
      full_json_response: aiAnalysis,
      risk_level: aiAnalysis.risk_level || 'low'
    });

    return NextResponse.json({ success: true, analysis: aiAnalysis });
  } catch (error) {
    console.error('Test Webhook Error:', error);
    return new NextResponse(error instanceof Error ? error.message : 'Internal Server Error', { status: 500 });
  }
}
