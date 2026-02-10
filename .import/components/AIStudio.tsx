import React from 'react';
import { Icon } from './Icon';
import { AIToolItem } from '../types';

const tools: AIToolItem[] = [
  { id: '1', title: 'AI 转绘', subtitle: '草图瞬间变大作', icon: 'brush', theme: 'blue' },
  { id: '2', title: '智能修复', subtitle: '老照片画质增强', icon: 'healing', theme: 'purple' },
  { id: '3', title: '魔力编辑', subtitle: '智能消除与替换', icon: 'auto_fix_high', theme: 'pink' },
];

const getThemeClasses = (theme: AIToolItem['theme']) => {
  switch (theme) {
    case 'blue':
      return {
        iconBg: 'bg-blue-500/10',
        iconText: 'text-blue-600 dark:text-blue-400',
        iconHoverBg: 'group-hover:bg-blue-500',
        iconHoverText: 'group-hover:text-white',
      };
    case 'purple':
      return {
        iconBg: 'bg-purple-500/10',
        iconText: 'text-purple-600 dark:text-purple-400',
        iconHoverBg: 'group-hover:bg-purple-500',
        iconHoverText: 'group-hover:text-white',
      };
    case 'pink':
      return {
        iconBg: 'bg-pink-500/10',
        iconText: 'text-pink-600 dark:text-pink-400',
        iconHoverBg: 'group-hover:bg-pink-500',
        iconHoverText: 'group-hover:text-white',
      };
  }
};

export const AIStudio: React.FC = () => {
  return (
    <>
      <div className="relative h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent my-8 mx-6">
        <div className="absolute left-1/2 -top-2.5 -translate-x-1/2 bg-background-light dark:bg-background-dark px-3 text-xs text-blue-400 font-medium uppercase tracking-widest">
          AI 创意工坊
        </div>
      </div>
      
      <section className="px-6 pb-4">
        <div className="bg-white dark:bg-card-dark rounded-3xl p-6 shadow-card border border-blue-50 dark:border-white/5 relative overflow-hidden">
          {/* Decorative Blur */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-100 dark:bg-primary/10 rounded-full blur-[80px] pointer-events-none"></div>
          
          <div className="flex items-center gap-2 mb-6 relative z-10">
            <Icon name="auto_awesome" className="text-primary animate-pulse" />
            <h2 className="text-xl font-bold text-gray-800 dark:text-white">AI 工作室</h2>
          </div>

          <div className="grid grid-cols-1 gap-4 relative z-10">
            {tools.map((tool) => {
              const theme = getThemeClasses(tool.theme);
              return (
                <div key={tool.id} className="group relative overflow-hidden rounded-2xl p-4 cursor-pointer bg-gradient-to-r from-blue-50 to-white dark:from-gray-800 dark:to-gray-900 border border-blue-100 dark:border-gray-700 shadow-sm hover:shadow-md active:scale-[0.99] transition-all duration-300 h-24 flex items-center">
                  <div className={`flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center mr-4 transition-colors duration-300 ${theme.iconBg} ${theme.iconText} ${theme.iconHoverBg} ${theme.iconHoverText}`}>
                    <Icon name={tool.icon} className="text-2xl" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-0.5">{tool.title}</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{tool.subtitle}</p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-white dark:bg-gray-800 shadow-sm flex items-center justify-center text-gray-400 group-hover:text-primary transition-colors">
                    <Icon name="arrow_forward" className="text-lg" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};