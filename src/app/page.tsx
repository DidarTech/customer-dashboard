'use client';

import React from 'react';
import { 
  MessageSquare, 
  AlertTriangle, 
  TrendingDown, 
  Target,
  ArrowUpRight,
  ArrowDownRight,
  ChevronRight
} from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';
import styles from './dashboard.module.css';
import { DashboardStats, ConversationDetailed } from '@/types';
import { TranslationKey } from '@/lib/translations';

// Mock Data
const mockStats: DashboardStats = {
  total_conversations: 1248,
  open_conversations: 42,
  needs_attention: 15,
  total_clients: 890,
  avg_accuracy: 94.5,
  total_errors: 23,
  angry_clients: 8,
  lost_sales: 3
};

const mockRecentConversations: Partial<ConversationDetailed>[] = [
  {
    id: '1',
    client_name: 'Ahmad M.',
    platform: 'whatsapp',
    status: 'needs_attention',
    latest_sentiment: 'frustrated',
    latest_accuracy: 75,
    started_at: '10 mins ago',
    primary_intent: 'pricing_inquiry'
  },
  {
    id: '2',
    client_name: 'Sarah K.',
    platform: 'messenger',
    status: 'resolved',
    latest_sentiment: 'satisfied',
    latest_accuracy: 98,
    started_at: '1 hour ago',
    primary_intent: 'support'
  },
  {
    id: '3',
    client_name: 'Nawzad R.',
    platform: 'whatsapp',
    status: 'open',
    latest_sentiment: 'neutral',
    latest_accuracy: 92,
    started_at: '2 hours ago',
    primary_intent: 'purchase'
  },
  {
    id: '4',
    client_name: 'Darya H.',
    platform: 'whatsapp',
    status: 'resolved',
    latest_sentiment: 'satisfied',
    latest_accuracy: 100,
    started_at: '3 hours ago',
    primary_intent: 'general_inquiry'
  }
];

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className={styles.dashboard}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>{t('dashboard_title' as TranslationKey)}</h1>
          <p className={styles.subtitle}>{t('app_subtitle' as TranslationKey)}</p>
        </div>
        <div className={styles.dateRange}>
          <button className={styles.dateButton}>Today</button>
          <button className={`${styles.dateButton} ${styles.active}`}>7 Days</button>
          <button className={styles.dateButton}>30 Days</button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className={styles.statsGrid}>
        <StatCard 
          title={t('stat_total_conversations' as TranslationKey)} 
          value={mockStats.total_conversations} 
          icon={MessageSquare} 
          trend="+12%" 
          trendUp={true}
          type="primary"
        />
        <StatCard 
          title={t('stat_avg_accuracy' as TranslationKey)} 
          value={`${mockStats.avg_accuracy}%`} 
          icon={Target} 
          trend="+2.4%" 
          trendUp={true}
          type="success"
        />
        <StatCard 
          title={t('stat_needs_attention' as TranslationKey)} 
          value={mockStats.needs_attention} 
          icon={AlertTriangle} 
          trend="-5%" 
          trendUp={true} // Less attention needed is good
          type="warning"
        />
        <StatCard 
          title={t('stat_lost_sales' as TranslationKey)} 
          value={mockStats.lost_sales} 
          icon={TrendingDown} 
          trend="+1" 
          trendUp={false}
          type="error"
        />
      </div>

      {/* Charts Area */}
      <div className={styles.chartsGrid}>
        <div className={`glass-panel ${styles.chartCard}`}>
          <div className={styles.chartHeader}>
            <h3 className={styles.chartTitle}>{t('performance_overview' as TranslationKey)}</h3>
          </div>
          <div className={styles.chartPlaceholder}>
            Line Chart Placeholder (AI Accuracy over time)
          </div>
        </div>
        <div className={`glass-panel ${styles.chartCard}`}>
          <div className={styles.chartHeader}>
            <h3 className={styles.chartTitle}>{t('sentiment_distribution' as TranslationKey)}</h3>
          </div>
          <div className={styles.chartPlaceholder}>
            Doughnut Chart Placeholder
          </div>
        </div>
      </div>

      {/* Recent Conversations Table */}
      <div className={`glass-panel ${styles.tableCard}`}>
        <div className={styles.tableHeader}>
          <h3 className={styles.chartTitle}>{t('recent_conversations' as TranslationKey)}</h3>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className={styles.conversationsTable}>
            <thead>
              <tr>
                <th>Client</th>
                <th>Platform</th>
                <th>Intent</th>
                <th>Sentiment</th>
                <th>AI Accuracy</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {mockRecentConversations.map((conv) => (
                <tr key={conv.id}>
                  <td>
                    <div className={styles.clientInfo}>
                      <div className={styles.clientAvatar}>
                        {conv.client_name?.charAt(0)}
                      </div>
                      <span>{conv.client_name}</span>
                    </div>
                  </td>
                  <td style={{ textTransform: 'capitalize' }}>{conv.platform}</td>
                  <td>
                    <span className="badge badge-neutral">
                      {conv.primary_intent?.replace('_', ' ')}
                    </span>
                  </td>
                  <td>
                    <SentimentBadge sentiment={conv.latest_sentiment as TranslationKey} t={t} />
                  </td>
                  <td>
                    <div className={styles.accuracyContainer}>
                      <div className={styles.accuracyText}>
                        <span>Score</span>
                        <span>{conv.latest_accuracy}%</span>
                      </div>
                      <div className={styles.accuracyBar}>
                        <div 
                          className={styles.accuracyFill} 
                          style={{ 
                            width: `${conv.latest_accuracy}%`,
                            backgroundColor: conv.latest_accuracy! >= 90 ? 'var(--success)' : conv.latest_accuracy! >= 70 ? 'var(--warning)' : 'var(--error)'
                          }}
                        />
                      </div>
                    </div>
                  </td>
                  <td>
                    <StatusBadge status={conv.status as TranslationKey} t={t} />
                  </td>
                  <td>
                    <button className={styles.actionButton}>
                      <ChevronRight size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Subcomponents for the dashboard

function StatCard({ title, value, icon: Icon, trend, trendUp, type }: { title: string, value: string | number, icon: React.ElementType, trend: string, trendUp: boolean, type: string }) {
  return (
    <div className={`glass-panel ${styles.statCard} ${styles[type]}`}>
      <div className={styles.statHeader}>
        <span>{title}</span>
        <div className={styles.statIcon}>
          <Icon size={20} />
        </div>
      </div>
      <div className={styles.statValue}>{value}</div>
      <div className={styles.statFooter}>
        <span className={`${styles.trend} ${trendUp ? styles.up : styles.down}`}>
          {trendUp ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
          {trend}
        </span>
        <span className={styles.trendText}>vs last week</span>
      </div>
    </div>
  );
}

function SentimentBadge({ sentiment, t }: { sentiment: string, t: (key: TranslationKey) => string }) {
  let badgeClass = 'badge-neutral';
  if (sentiment === 'satisfied') badgeClass = 'badge-success';
  if (sentiment === 'frustrated' || sentiment === 'angry') badgeClass = 'badge-error';
  if (sentiment === 'curious') badgeClass = 'badge-warning';

  return (
    <span className={`badge ${badgeClass}`}>
      {t(sentiment as TranslationKey) || sentiment}
    </span>
  );
}

function StatusBadge({ status, t }: { status: string, t: (key: TranslationKey) => string }) {
  let badgeClass = 'badge-neutral';
  if (status === 'open') badgeClass = 'badge-success'; // Using success style for open? Or maybe primary
  if (status === 'resolved') badgeClass = 'badge-neutral';
  if (status === 'needs_attention' || status === 'escalated') badgeClass = 'badge-warning';

  return (
    <span className={`badge ${badgeClass}`}>
      {t(`filter_${status}` as TranslationKey) || status.replace('_', ' ')}
    </span>
  );
}
