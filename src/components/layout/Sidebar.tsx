'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  MessageSquare, 
  BarChart3, 
  Files, 
  Lightbulb, 
  Settings,
  LogOut
} from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';
import styles from './layout.module.css';

export const Sidebar: React.FC = () => {
  const { t } = useLanguage();
  const pathname = usePathname();

  const navItems = [
    { href: '/', icon: LayoutDashboard, labelKey: 'nav_dashboard' as const },
    { href: '/conversations', icon: MessageSquare, labelKey: 'nav_conversations' as const },
    { href: '/analysis', icon: BarChart3, labelKey: 'nav_analysis' as const },
    { href: '/files', icon: Files, labelKey: 'nav_files' as const },
    { href: '/tips', icon: Lightbulb, labelKey: 'nav_tips' as const },
    { href: '/settings', icon: Settings, labelKey: 'nav_settings' as const },
  ];

  return (
    <aside className={`glass-panel ${styles.sidebar}`}>
      <div className={styles.sidebarHeader}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>
            <BarChart3 size={24} color="var(--bg-color)" />
          </div>
          <div className={styles.logoText}>
            <h2>SmartAnalyzer</h2>
            <span>AI Customer Service</span>
          </div>
        </div>
      </div>

      <nav className={styles.sidebarNav}>
        <ul>
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
            return (
              <li key={item.href}>
                <Link 
                  href={item.href} 
                  className={`${styles.navLink} ${isActive ? styles.active : ''}`}
                >
                  <item.icon size={20} className={styles.navIcon} />
                  <span>{t(item.labelKey)}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className={styles.sidebarFooter}>
        <button className={styles.logoutButton}>
          <LogOut size={20} className={styles.navIcon} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};
