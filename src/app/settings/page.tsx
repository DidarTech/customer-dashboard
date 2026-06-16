'use client';

import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { Settings, Globe, User, Shield } from 'lucide-react';

export default function SettingsPage() {
  const { t, language, setLanguage } = useLanguage();

  return (
    <div className="page-container animate-fade-in">
      <div className="glass-panel" style={{ padding: '2rem', minHeight: '80vh', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'var(--neutral)', padding: '0.75rem', borderRadius: 'var(--radius-md)', display: 'flex', boxShadow: 'var(--shadow-md)' }}>
            <Settings size={28} color="white" />
          </div>
          <div>
            <h1 style={{ margin: 0, fontSize: '1.75rem' }}>{t('nav_settings')}</h1>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          
          {/* Language Settings */}
          <div className="glass-panel" style={{ padding: '1.5rem', background: 'rgba(255, 255, 255, 0.6)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--surface-border)', paddingBottom: '0.5rem' }}>
              <Globe size={20} color="var(--primary)" />
              <h3 style={{ margin: 0 }}>{t('edit')} Language</h3>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <select 
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as any)}
                  style={{ width: '100%', padding: '0.75rem' }}
                >
                  <option value="ku">کوردی</option>
                  <option value="ar">العربية</option>
                  <option value="en">English</option>
                </select>
              </label>
            </div>
          </div>

          {/* Account Settings */}
          <div className="glass-panel" style={{ padding: '1.5rem', background: 'rgba(255, 255, 255, 0.6)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--surface-border)', paddingBottom: '0.5rem' }}>
              <User size={20} color="var(--primary)" />
              <h3 style={{ margin: 0 }}>{t('client')} Profile</h3>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <p style={{ color: 'var(--text-muted)' }}>{t('no_data')}</p>
            </div>
          </div>

          {/* Security Settings */}
          <div className="glass-panel" style={{ padding: '1.5rem', background: 'rgba(255, 255, 255, 0.6)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--surface-border)', paddingBottom: '0.5rem' }}>
              <Shield size={20} color="var(--primary)" />
              <h3 style={{ margin: 0 }}>Security</h3>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <p style={{ color: 'var(--text-muted)' }}>{t('no_data')}</p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
