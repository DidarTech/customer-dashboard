'use client';

import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { BarChart3, BrainCircuit, Activity } from 'lucide-react';

export default function AnalysisPage() {
  const { t } = useLanguage();

  return (
    <div className="page-container animate-fade-in">
      <div className="glass-panel" style={{ padding: '2rem', minHeight: '80vh', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'var(--primary)', padding: '0.75rem', borderRadius: 'var(--radius-md)', display: 'flex', boxShadow: 'var(--shadow-md)' }}>
            <BarChart3 size={28} color="white" />
          </div>
          <div>
            <h1 style={{ margin: 0, fontSize: '1.75rem' }}>{t('analysis_title')}</h1>
            <p style={{ margin: 0, color: 'var(--text-secondary)' }}>{t('performance_overview')}</p>
          </div>
        </div>

        {/* Stats Row Placeholder */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
          {[1, 2, 3].map((i) => (
            <div key={i} className="glass-panel" style={{ padding: '1.5rem', background: 'rgba(255, 255, 255, 0.6)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ margin: 0, color: 'var(--text-secondary)' }}>{t('accuracy')}</h3>
                <Activity size={20} color="var(--accent)" />
              </div>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary)' }}>--%</div>
            </div>
          ))}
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
          <BrainCircuit size={64} color="var(--text-muted)" style={{ opacity: 0.5, marginBottom: '1rem' }} />
          <h3 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>{t('loading')}</h3>
          <p style={{ color: 'var(--text-muted)' }}>{t('no_data')}</p>
        </div>

      </div>
    </div>
  );
}
