import pdf from 'pdf-parse';
import { generateEmbedding } from './semantic-search';
import { createAdminClient } from '../supabase/server';

/**
 * دابەشکردنی دەقە زۆرەکان بۆ پارچەی بچووکتر
 * بۆ ئەوەی AI بتوانێت بە ئاسانی لێی تێبگات
 */
function chunkText(text: string, maxChunkSize: number = 1000): string[] {
  const paragraphs = text.split(/\n\s*\n/);
  const chunks: string[] = [];
  let currentChunk = '';

  for (const p of paragraphs) {
    if ((currentChunk.length + p.length) > maxChunkSize && currentChunk.length > 0) {
      chunks.push(currentChunk.trim());
      currentChunk = '';
    }
    currentChunk += p + '\n\n';
  }
  
  if (currentChunk.trim().length > 0) {
    chunks.push(currentChunk.trim());
  }

  return chunks;
}

/**
 * خوێندنەوەی PDF و دروستکردنی ڤێکتۆر لە داتابەیس
 */
export async function processPDFDocument(fileBuffer: Buffer, fileName: string, description: string) {
  try {
    const supabase = createAdminClient();

    // ١. خوێندنەوەی PDF
    const pdfData = await pdf(fileBuffer);
    const text = pdfData.text;

    // ٢. تۆمارکردنی فایلەکە لە خشتەی knowledge_documents
    const { data: doc, error: docError } = await supabase.from('knowledge_documents').insert({
      file_name: fileName,
      file_type: 'pdf',
      file_path: `/uploads/${fileName}`,
      file_size_bytes: fileBuffer.length,
      description: description
    }).select('id').single();

    if (docError || !doc) throw new Error('Failed to create document record');

    // ٣. دابەشکردنی دەقەکە بۆ چەند پارچەیەک
    const chunks = chunkText(text);

    // ٤. گۆڕینی هەر پارچەیەک بۆ ڤێکتۆر (Embeddings) و خەزنکردنی
    for (let i = 0; i < chunks.length; i++) {
      const chunk = chunks[i];
      const embedding = await generateEmbedding(chunk);

      await supabase.from('knowledge_vectors').insert({
        document_id: doc.id,
        chunk_text: chunk,
        chunk_index: i,
        embedding: embedding, // دەبێتە 768 ژمارە
        page_number: Math.ceil((i + 1) / (chunks.length / pdfData.numpages)) // مەزەندەی پەڕە
      });
    }

    return { success: true, documentId: doc.id, chunksProcessed: chunks.length };

  } catch (error) {
    console.error('Error processing PDF:', error);
    throw error;
  }
}
