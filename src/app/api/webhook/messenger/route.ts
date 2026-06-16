import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/server';
import { analyzeConversation } from '@/lib/ai-engine/analyzer';
import { searchKnowledgeBase } from '@/lib/rag/semantic-search';

// ١. پشتڕاستکردنەوەی Webhook بۆ مێتا
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const mode = searchParams.get('hub.mode');
  const token = searchParams.get('hub.verify_token');
  const challenge = searchParams.get('hub.challenge');

  const VERIFY_TOKEN = process.env.MESSENGER_VERIFY_TOKEN;

  if (mode && token) {
    if (mode === 'subscribe' && token === VERIFY_TOKEN) {
      console.log('WEBHOOK_VERIFIED');
      return new NextResponse(challenge, { status: 200 });
    } else {
      return new NextResponse('Forbidden', { status: 403 });
    }
  }

  return new NextResponse('Bad Request', { status: 400 });
}

// ٢. وەرگرتنی نامەکان لە کڕیار و خاوەن کارەوە
export async function POST(request: Request) {
  try {
    const body = await request.json();

    // دڵنیابوونەوە لەوەی داتاکە لە پەیجی فەیسبووکەوە هاتووە
    if (body.object === 'page') {
      const supabase = createAdminClient();

      for (const entry of body.entry) {
        for (const webhook_event of entry.messaging) {
          
          const senderId = webhook_event.sender.id; // ئایدی کڕیار
          const recipientId = webhook_event.recipient.id; // ئایدی پەیجەکەمان
          const messageContent = webhook_event.message?.text || '';
          const isEcho = webhook_event.message?.is_echo; // ئەگەر is_echo ڕاست بێت واتە خاوەن کار وەڵامی داوەتەوە

          if (!messageContent) continue; // گەر نامەکە تێکست نەبێت (وەک وێنە) بۆ ئێستا وازی لێدەهێنین

          // دیاریکردنی ڕۆڵی نێرەر
          const senderRole = isEcho ? 'owner' : 'client';
          const platformUserId = isEcho ? recipientId : senderId;

          // ١. ئایا کڕیارەکە پێشتر لە داتابەیسەکەماندا هەیە؟
          let { data: client } = await supabase
            .from('clients')
            .select('id')
            .eq('platform_user_id', platformUserId)
            .eq('platform', 'messenger')
            .single();

          // ئەگەر نەبوو، دروستی بکە
          if (!client) {
            const { data: newClient } = await supabase
              .from('clients')
              .insert({
                platform: 'messenger',
                platform_user_id: platformUserId,
                customer_segment: 'new'
              })
              .select('id')
              .single();
            client = newClient;
          }

          if (!client) continue;

          // ٢. دۆزینەوەی گفتوگۆی کراوە یان دروستکردنی دانەیەکی نوێ
          let { data: conversation } = await supabase
            .from('conversations')
            .select('id')
            .eq('client_id', client.id)
            .eq('status', 'open')
            .single();

          if (!conversation) {
            const { data: newConversation } = await supabase
              .from('conversations')
              .insert({
                client_id: client.id,
                status: 'open',
                language: 'ku'
              })
              .select('id')
              .single();
            conversation = newConversation;
          }

          if (!conversation) continue;

          // ٣. پاشەکەوتکردنی نامەکە لە داتابەیس (هەروەها پاشەکەوتکردنی هەموو داتا خاوەکەی مێتا بۆ سەلامەتی)
          const { data: insertedMessage } = await supabase
            .from('messages')
            .insert({
              conversation_id: conversation.id,
              sender_role: senderRole,
              message_type: 'text',
              content: messageContent,
              raw_meta_payload: webhook_event
            })
            .select('*')
            .single();

          // ٤. کاتێک خاوەن کار وەڵام دەداتەوە، ساتی شیکردنەوەی AI یە!
          if (senderRole === 'owner' && insertedMessage) {
            // هێنانی کۆتا ٥ نامەی گفتوگۆکە
            const { data: recentMessages } = await supabase
              .from('messages')
              .select('*')
              .eq('conversation_id', conversation.id)
              .order('created_at', { ascending: true })
              .limit(10);

            if (recentMessages && recentMessages.length > 0) {
              // هێنانی زانیاری لە فایلەکانەوە (RAG) بەپێی قسەکانی کڕیار و خاوەن کار
              const searchContext = await searchKnowledgeBase(messageContent);
              
              // ناردن بۆ مەکینەی AI
              const aiAnalysis = await analyzeConversation(recentMessages, searchContext);

              // پاشەکەوتکردنی دەرەنجامی AI لە داتابەیس
              await supabase.from('ai_analysis_logs').insert({
                conversation_id: conversation.id,
                message_id: insertedMessage.id,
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

              // نوێکردنەوەی باری گفتوگۆکە ئەگەر مەترسیدار بوو
              if (aiAnalysis.risk_level === 'high' || aiAnalysis.risk_level === 'critical') {
                await supabase.from('conversations')
                  .update({ status: 'needs_attention', priority: aiAnalysis.risk_level })
                  .eq('id', conversation.id);
              }
            }
          }
        }
      }

      return new NextResponse('EVENT_RECEIVED', { status: 200 });
    } else {
      return new NextResponse('Not Found', { status: 404 });
    }
  } catch (error) {
    console.error('Webhook Error:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
