'use client';

import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { Lightbulb, CheckCircle2, Clock } from 'lucide-react';

export default function TipsPage() {
  const { t } = useLanguage();

  return (
    <div className="page-container animate-fade-in">
      <div className="glass-panel" style={{ padding: '2rem', minHeight: '80vh', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'var(--warning)', padding: '0.75rem', borderRadius: 'var(--radius-md)', display: 'flex', boxShadow: 'var(--shadow-md)' }}>
            <Lightbulb size={28} color="white" />
          </div>
          <div>
            <h1 style={{ margin: 0, fontSize: '1.75rem' }}>{t('tips_title')}</h1>
            <p style={{ margin: 0, color: 'var(--text-secondary)' }}>{t('sales_tip_type')}</p>
          </div>
        </div>

        {/* Filters/Tabs */}
        <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--surface-border)', paddingBottom: '1rem' }}>
          <button style={{ 
            background: 'var(--primary)', 
            color: 'white',
            border: 'none', 
            padding: '0.5rem 1rem', 
            borderRadius: 'var(--radius-full)', 
            fontWeight: 500
          }}>
            {t('tip_pending')}
          </button>
          <button style={{ 
            background: 'transparent', 
            color: 'var(--text-secondary)',
            border: '1px solid var(--surface-border)', 
            padding: '0.5rem 1rem', 
            borderRadius: 'var(--radius-full)', 
            fontWeight: 500
          }}>
            {t('tip_applied')}
          </button>
        </div>

        {/* Main Content Area */}
        <div className="glass-panel" style={{ 
          flex: 1, 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          justifyContent: 'center', 
          background: 'rgba(255, 255, 255, 0.4)',
          borderStyle: 'dashed'
        }}>
          <Lightbulb size={64} color="var(--warning)" style={{ opacity: 0.3, marginBottom: '1rem' }} />
          <h3 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>{t('no_data')}</h3>
        </div>

      </div>
    </div>
  );
}
