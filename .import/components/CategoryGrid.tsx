import React from 'react';
import { Icon } from './Icon';
import { CategoryItem } from '../types';

const categories: CategoryItem[] = [
  { id: '1', name: '可爱', icon: 'pets', colorType: 'blue' },
  { id: '2', name: '表情包', icon: 'emoji_emotions', colorType: 'yellow' },
  { id: '3', name: '动漫', icon: 'auto_awesome', colorType: 'sky' },
  { id: '4', name: '像素', icon: 'grid_on', colorType: 'green' },
  { id: '5', name: '3D', icon: 'view_in_ar', colorType: 'purple' },
  { id: '6', name: '唯美', icon: 'favorite', colorType: 'red' },
  { id: '7', name: '职场', icon: 'work', colorType: 'orange' },
  { id: '8', name: '节日', icon: 'celebration', colorType: 'teal' },
  { id: '9', name: '文字', icon: 'title', colorType: 'indigo' },
  { id: '10', name: '更多', icon: 'more_horiz', colorType: 'more' },
];

const getColorClasses = (type: CategoryItem['colorType']) => {
  switch (type) {
    case 'blue':
      return 'bg-gradient-to-br from-blue-400 to-primary text-white shadow-lg shadow-blue-200 dark:shadow-none';
    case 'yellow':
      return 'text-yellow-500 bg-white dark:bg-card-dark border border-gray-100 dark:border-gray-700';
    case 'sky':
      return 'text-blue-400 bg-white dark:bg-card-dark border border-gray-100 dark:border-gray-700';
    case 'green':
      return 'text-green-500 bg-white dark:bg-card-dark border border-gray-100 dark:border-gray-700';
    case 'purple':
      return 'text-purple-500 bg-white dark:bg-card-dark border border-gray-100 dark:border-gray-700';
    case 'red':
      return 'text-red-500 bg-white dark:bg-card-dark border border-gray-100 dark:border-gray-700';
    case 'orange':
      return 'text-orange-500 bg-white dark:bg-card-dark border border-gray-100 dark:border-gray-700';
    case 'teal':
      return 'text-teal-500 bg-white dark:bg-card-dark border border-gray-100 dark:border-gray-700';
    case 'indigo':
      return 'text-indigo-500 bg-white dark:bg-card-dark border border-gray-100 dark:border-gray-700';
    case 'more':
      return 'bg-primary/10 border border-primary/30 text-primary';
    default:
      return 'bg-white text-gray-500';
  }
};

export const CategoryGrid: React.FC = () => {
  return (
    <section className="mb-8">
      <div className="px-6 flex justify-between items-end mb-4">
        <h2 className="text-xl font-bold tracking-tight text-gray-800 dark:text-gray-100">热门表情</h2>
        <button className="text-xs font-semibold text-primary flex items-center gap-1 hover:opacity-80">
          查看全部 <Icon name="chevron_right" className="text-sm" />
        </button>
      </div>
      <div className="px-4">
        <div className="grid grid-cols-5 gap-y-6 gap-x-2">
          {categories.map((item) => (
            <div key={item.id} className="flex flex-col items-center gap-2 group cursor-pointer">
              <div className={`w-14 h-14 rounded-full flex items-center justify-center group-active:scale-95 transition-transform shadow-sm ${getColorClasses(item.colorType)}`}>
                <Icon name={item.icon} className="text-2xl" />
              </div>
              <span className={`text-[11px] font-medium ${item.colorType === 'more' ? 'text-primary' : 'text-gray-500 group-hover:text-primary'} transition-colors`}>
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};