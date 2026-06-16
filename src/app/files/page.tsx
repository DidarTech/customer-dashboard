'use client';

import React, { useState, useRef } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { Files, UploadCloud, FileText, CheckCircle, AlertCircle } from 'lucide-react';

export default function FilesPage() {
  const { t } = useLanguage();
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      setUploadStatus('error');
      setErrorMessage(t('only_pdf_supported') || 'تەنها فایلی PDF ڕێگەپێدراوە');
      return;
    }

    setIsUploading(true);
    setUploadStatus('idle');

    const formData = new FormData();
    formData.append('file', file);
    formData.append('description', 'Uploaded via dashboard');

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        setUploadStatus('success');
      } else {
        setUploadStatus('error');
        setErrorMessage(data.error || 'Failed to upload file');
      }
    } catch (error) {
      setUploadStatus('error');
      setErrorMessage('Network error occurred');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  return (
    <div className="page-container animate-fade-in">
      <div className="glass-panel" style={{ padding: '2rem', minHeight: '80vh', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: 'var(--primary)', padding: '0.75rem', borderRadius: 'var(--radius-md)', display: 'flex', boxShadow: 'var(--shadow-md)' }}>
              <Files size={28} color="white" />
            </div>
            <div>
              <h1 style={{ margin: 0, fontSize: '1.75rem' }}>{t('files_title')}</h1>
            </div>
          </div>
          
          <button 
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            style={{ 
              background: isUploading ? 'var(--text-muted)' : 'var(--primary)', 
              color: 'white',
              border: 'none', 
              padding: '0.75rem 1.5rem', 
              borderRadius: 'var(--radius-md)', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem',
              boxShadow: 'var(--shadow-md)',
              fontWeight: 500,
              cursor: isUploading ? 'not-allowed' : 'pointer'
            }}>
            <UploadCloud size={20} />
            <span>{isUploading ? t('uploading') || 'بەرزدەکرێتەوە...' : t('upload_file')}</span>
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileSelect} 
            accept="application/pdf"
            style={{ display: 'none' }} 
          />
        </div>

        {/* Upload Status */}
        {uploadStatus === 'success' && (
          <div style={{ padding: '1rem', background: '#dcfce7', color: '#166534', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CheckCircle size={20} />
            <span>فایلەکە بە سەرکەوتوویی بەرزکرایەوە و شیکرایەوە لەلایەن زیرەکی دەستکردەوە.</span>
          </div>
        )}
        {uploadStatus === 'error' && (
          <div style={{ padding: '1rem', background: '#fee2e2', color: '#991b1b', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertCircle size={20} />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Upload Dropzone */}
        <div 
          onClick={() => fileInputRef.current?.click()}
          className="glass-panel" 
          style={{ 
            padding: '3rem', 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center', 
            background: 'rgba(255, 255, 255, 0.4)',
            border: '2px dashed var(--primary)',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            opacity: isUploading ? 0.5 : 1
          }}>
          <UploadCloud size={48} color="var(--primary)" style={{ marginBottom: '1rem' }} />
          <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--text-primary)' }}>{t('drag_drop')}</h3>
          <p style={{ margin: 0, color: 'var(--text-muted)' }}>{t('or')} <span style={{ color: 'var(--primary)', fontWeight: 500 }}>{t('browse_files')}</span></p>
        </div>

        {/* File List Placeholder */}
        <div className="glass-panel" style={{ flex: 1, padding: '1.5rem', background: 'rgba(255, 255, 255, 0.6)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
            <FileText size={20} />
            <h3 style={{ margin: 0 }}>{t('file_name')}</h3>
          </div>
          <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
            {t('no_files')}
          </div>
        </div>

      </div>
    </div>
  );
}
