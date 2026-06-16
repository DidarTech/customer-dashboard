import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/server';
import { analyzeConversation } from '@/lib/ai-engine/analyzer';
import { searchKnowledgeBase } from '@/lib/rag/semantic-search';

// ١. پشتڕاستکردنەوەی Webhook بۆ WhatsApp
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const mode = searchParams.get('hub.mode');
  const token = searchParams.get('hub.verify_token');
  const challenge = searchParams.get('hub.challenge');

  const VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN;

  if (mode && token) {
    if (mode === 'subscribe' && token === VERIFY_TOKEN) {
      console.log('WHATSAPP_WEBHOOK_VERIFIED');
      return new NextResponse(challenge, { status: 200 });
    } else {
      return new NextResponse('Forbidden', { status: 403 });
    }
  }

  return new NextResponse('Bad Request', { status: 400 });
}

// ٢. وەرگرتنی نامەکانی واتساپ
export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (body.object) {
      const supabase = createAdminClient();

      if (body.entry && body.entry[0].changes && body.entry[0].changes[0].value.messages) {
        const change = body.entry[0].changes[0].value;
        const message = change.messages[0];
        const contact = change.contacts?.[0];
        
        const clientPhone = message.from;
        const messageContent = message.text?.body;
        const clientName = contact?.profile?.name || null;

        if (!messageContent) return new NextResponse('No text message', { status: 200 });

        // پڕۆسەی هاوشێوەی مەسینجەر: بینینەوەی کڕیار
        let { data: client } = await supabase
          .from('clients')
          .select('id')
          .eq('platform_user_id', clientPhone)
          .eq('platform', 'whatsapp')
          .single();

        if (!client) {
          const { data: newClient } = await supabase
            .from('clients')
            .insert({
              platform: 'whatsapp',
              platform_user_id: clientPhone,
              name: clientName,
              customer_segment: 'new'
            })
            .select('id')
            .single();
          client = newClient;
        }

        if (!client) return new NextResponse('Client error', { status: 200 });

        // گفتوگۆ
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

        // داخڵکردنی نامەکە
        await supabase
          .from('messages')
          .insert({
            conversation_id: conversation!.id,
            sender_role: 'client',
            message_type: 'text',
            content: messageContent,
            raw_meta_payload: body
          });
          
        // تێبینی: لە واتساپدا، کاتێک خاوەن کار وەڵام دەداتەوە لە ڕێگەی API دەینێرێت نەک لێرە بیگرین.
        // بۆیە ئەگەر سیستەمێکی تەواوی CRM هەبێت، شیکردنەوەکە لە کاتی ناردنی API ی وەڵامەکەدا دەکرێت.
        // بەڵام لێرەدا دەتوانین ڕاستەوخۆ بە دوگمەیەک لە داشبۆردەکە وەڵام بدەینەوە.
      }
      return new NextResponse('EVENT_RECEIVED', { status: 200 });
    } else {
      return new NextResponse('Not Found', { status: 404 });
    }
  } catch (error) {
    console.error('WhatsApp Webhook Error:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
