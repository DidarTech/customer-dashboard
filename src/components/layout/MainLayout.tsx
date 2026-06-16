'use client';

import React from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content animate-fade-in">
        <Header />
        <div className="page-container">
          {children}
        </div>
      </main>
    </div>
  );
};
