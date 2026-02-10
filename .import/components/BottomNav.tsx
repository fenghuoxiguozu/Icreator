import React from 'react';
import { Icon } from './Icon';

export const BottomNav: React.FC = () => {
  return (
    <nav className="absolute bottom-8 left-6 right-6 z-50">
      <div className="bg-white/90 dark:bg-card-dark/90 backdrop-blur-xl border border-blue-100 dark:border-white/10 rounded-full shadow-2xl shadow-blue-900/10 px-6 py-3 flex justify-between items-center">
        <button className="flex flex-col items-center gap-1 w-12 text-primary">
          <Icon name="home" className="text-2xl" />
          <span className="text-[10px] font-medium">首页</span>
        </button>
        
        <button className="relative -top-8 bg-primary text-white w-14 h-14 rounded-full flex items-center justify-center shadow-glow border-4 border-background-light dark:border-background-dark transform transition-transform hover:scale-110 active:scale-95">
          <Icon name="add" className="text-3xl" />
        </button>
        
        <button className="flex flex-col items-center gap-1 w-12 text-gray-400 hover:text-primary transition-colors">
          <Icon name="collections" className="text-2xl" />
          <span className="text-[10px] font-medium">作品库</span>
        </button>
      </div>
    </nav>
  );
};