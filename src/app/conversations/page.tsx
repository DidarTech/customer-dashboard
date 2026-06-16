'use client';

import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { MessageSquare, Search, Filter } from 'lucide-react';

export default function ConversationsPage() {
  const { t } = useLanguage();

  return (
    <div className="page-container animate-fade-in">
      <div className="glass-panel" style={{ padding: '2rem', minHeight: '80vh', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: 'var(--primary)', padding: '0.75rem', borderRadius: 'var(--radius-md)', display: 'flex', boxShadow: 'var(--shadow-md)' }}>
              <MessageSquare size={28} color="white" />
            </div>
            <div>
              <h1 style={{ margin: 0, fontSize: '1.75rem' }}>{t('conversations_title')}</h1>
              <p style={{ margin: 0, color: 'var(--text-secondary)' }}>{t('stat_total_conversations')}: 0</p>
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <div style={{ position: 'relative' }}>
              <Search size={18} color="var(--text-muted)" style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', left: '1rem' }} />
              <input 
                type="text" 
                placeholder={t('search_placeholder')} 
                style={{ paddingLeft: '2.5rem', width: '250px' }}
              />
            </div>
            <button style={{ 
              background: 'var(--surface-color)', 
              border: '1px solid var(--surface-border)', 
              padding: '0.5rem 1rem', 
              borderRadius: 'var(--radius-md)', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <Filter size={18} color="var(--primary)" />
              <span>{t('filter_all')}</span>
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="glass-panel" style={{ 
          flex: 1, 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          justifyContent: 'center', 
          background: 'rgba(255, 255, 255, 0.4)',
          borderStyle: 'dashed'
        }}>
          <MessageSquare size={64} color="var(--text-muted)" style={{ opacity: 0.5, marginBottom: '1rem' }} />
          <h3 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>{t('no_conversations')}</h3>
          <p style={{ color: 'var(--text-muted)' }}>{t('no_data')}</p>
        </div>

      </div>
    </div>
  );
}
