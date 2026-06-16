'use client';

import React from 'react';
import { Bell, Search, User, Globe } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';
import { TranslationKey, Language } from '@/lib/translations';
import styles from './layout.module.css';

export const Header: React.FC = () => {
  const { t, language, setLanguage } = useLanguage();

  return (
    <header className={`glass-panel ${styles.header}`}>
      <div className={styles.headerLeft}>
        <div className={styles.searchBar}>
          <Search size={18} className={styles.searchIcon} />
          <input 
            type="text" 
            placeholder={t('search_placeholder' as TranslationKey)} 
            className={styles.searchInput}
          />
        </div>
      </div>

      <div className={styles.headerRight}>
        <div className={styles.languageSelector}>
          <Globe size={18} className={styles.icon} />
          <select 
            value={language} 
            onChange={(e) => setLanguage(e.target.value as Language)}
            className={styles.langSelect}
          >
            <option value="ku">Kurdish (کوردی)</option>
            <option value="ar">Arabic (العربية)</option>
            <option value="en">English</option>
          </select>
        </div>

        <button className={styles.iconButton}>
          <Bell size={20} />
          <span className={styles.notificationBadge}></span>
        </button>

        <div className={styles.userInfo}>
          <div className={styles.avatar}>
            <User size={20} />
          </div>
          <div className={styles.userDetails}>
            <span className={styles.userName}>Admin</span>
            <span className={styles.userRole}>Owner</span>
          </div>
        </div>
      </div>
    </header>
  );
};
