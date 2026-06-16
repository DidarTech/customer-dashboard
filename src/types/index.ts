// =============================================================
// جۆرەکانی داتا بۆ سیستەمی شیکارکەری گفتوگۆ
// =============================================================

// کڕیار
export interface Client {
  id: string;
  platform: 'whatsapp' | 'messenger';
  platform_user_id: string;
  name: string | null;
  customer_segment: 'new' | 'loyal' | 'unhappy' | 'vip';
  created_at: string;
  last_interaction_at: string;
}

// گفتوگۆ
export interface Conversation {
  id: string;
  client_id: string;
  status: 'open' | 'resolved' | 'needs_attention' | 'escalated';
  primary_intent: string;
  priority: 'low' | 'normal' | 'high' | 'urgent';
  language: 'ku' | 'ar' | 'en';
  started_at: string;
  closed_at: string | null;
  updated_at: string;
}

// گفتوگۆی تەواو بە زانیاری کڕیار
export interface ConversationDetailed extends Conversation {
  client_name: string | null;
  platform: 'whatsapp' | 'messenger';
  platform_user_id: string;
  customer_segment: string;
  message_count: number;
  last_message: string | null;
  latest_sentiment: string | null;
  latest_accuracy: number | null;
}

// نامە
export interface Message {
  id: string;
  conversation_id: string;
  sender_role: 'client' | 'owner';
  message_type: 'text' | 'image_url' | 'audio' | 'document' | 'video' | 'location' | 'sticker';
  content: string | null;
  raw_meta_payload: Record<string, unknown> | null;
  is_read: boolean;
  created_at: string;
}

// هەڵە دۆزراوەکان
export interface DetectedError {
  error_type: string;
  description: string;
  correct_info: string;
  source_file: string;
}

// سەرچاوەی بنکەی زانیاری
export interface DatabaseReference {
  file_name: string;
  section: string;
}

// شتە دەرهێنراوەکان
export interface ExtractedEntities {
  client_name?: string;
  phone?: string;
  email?: string;
  [key: string]: string | undefined;
}

// شیکردنەوەی AI
export interface AIAnalysis {
  id: string;
  conversation_id: string;
  message_id: string | null;
  client_sentiment: 'satisfied' | 'angry' | 'curious' | 'frustrated' | 'neutral';
  client_intent: string;
  owner_reply_accuracy: number;
  is_owner_reply_accurate: boolean;
  detected_errors: DetectedError[];
  suggested_reply: string | null;
  sales_improvement_tip: string | null;
  lost_sale_reason: string | null;
  conversation_summary: string | null;
  extracted_entities: ExtractedEntities;
  database_references: DatabaseReference[];
  full_json_response: Record<string, unknown> | null;
  tokens_used: number;
  risk_level: 'low' | 'medium' | 'high' | 'critical';
  created_at: string;
}

// فایلی بنکەی زانیاری
export interface KnowledgeDocument {
  id: string;
  file_name: string;
  file_type: 'pdf' | 'excel' | 'csv' | 'text' | 'docx';
  file_path: string;
  file_size_bytes: number | null;
  description: string | null;
  is_active: boolean;
  version: number;
  uploaded_at: string;
  updated_at: string;
}

// وانەی فێربوون
export interface LearningLesson {
  id: string;
  analysis_id: string | null;
  lesson_type: 'error_correction' | 'sales_tip' | 'policy_update' | 'tone_improvement';
  lesson_content: string;
  is_applied: boolean;
  applied_at: string | null;
  created_at: string;
}

// ئاماری داشبۆرد
export interface DashboardStats {
  total_conversations: number;
  open_conversations: number;
  needs_attention: number;
  total_clients: number;
  avg_accuracy: number;
  total_errors: number;
  angry_clients: number;
  lost_sales: number;
}

// ڕێکخستنەکان
export interface Setting {
  id: string;
  key: string;
  value: unknown;
  description: string | null;
  updated_at: string;
}

// زمان
export type Language = 'ku' | 'ar' | 'en';
export type Direction = 'rtl' | 'ltr';

export const LANGUAGE_CONFIG: Record<Language, { name: string; nativeName: string; dir: Direction }> = {
  ku: { name: 'Kurdish', nativeName: 'کوردی', dir: 'rtl' },
  ar: { name: 'Arabic', nativeName: 'العربية', dir: 'rtl' },
  en: { name: 'English', nativeName: 'English', dir: 'ltr' },
};

// فۆرماتی وەڵامی JSON ی AI
export interface AIJsonResponse {
  conversation_summary: string;
  client_sentiment: string;
  client_intent: string;
  owner_reply_accuracy: number;
  detected_errors: DetectedError[];
  suggested_reply: string;
  database_references: DatabaseReference[];
  extracted_entities: ExtractedEntities;
  sales_improvement_tip: string;
}

// ئاماری هەست
export interface SentimentStats {
  satisfied: number;
  angry: number;
  curious: number;
  frustrated: number;
  neutral: number;
}

// ئاماری مەبەست
export interface IntentStats {
  pricing_inquiry: number;
  complaint: number;
  return_request: number;
  purchase: number;
  support: number;
  general_inquiry: number;
}
