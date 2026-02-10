import React from 'react';
import { Icon } from './Icon';

export const SearchBar: React.FC = () => {
  return (
    <div className="px-6 mb-6">
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Icon name="search" className="text-gray-400 group-focus-within:text-primary transition-colors" />
        </div>
        <input 
          className="block w-full pl-12 pr-12 py-3.5 bg-white dark:bg-card-dark border-none rounded-full text-sm placeholder-gray-400 focus:ring-2 focus:ring-primary/50 transition-all shadow-card text-gray-700 dark:text-gray-200 outline-none" 
          placeholder="搜索表情包或灵感词..." 
          type="text" 
        />
        <button className="absolute inset-y-0 right-2 pr-2 flex items-center">
          <div className="bg-primary/10 p-1.5 rounded-full text-primary hover:bg-primary hover:text-white transition-colors flex items-center justify-center">
            <Icon name="mic" className="text-lg" />
          </div>
        </button>
      </div>
    </div>
  );
};