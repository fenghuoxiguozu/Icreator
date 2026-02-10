import React from 'react';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { CategoryGrid } from './components/CategoryGrid';
import { AIStudio } from './components/AIStudio';
import { BottomNav } from './components/BottomNav';

function App() {
  return (
    <div className="w-full max-w-md bg-background-light dark:bg-background-dark h-screen relative shadow-2xl overflow-hidden flex flex-col">
      <Header />
      
      <main className="flex-1 overflow-y-auto pb-32 scrollbar-hide">
        <SearchBar />
        <CategoryGrid />
        <AIStudio />
      </main>

      <BottomNav />
      
      {/* Decorative safe area spacer */}
      <div className="h-4 w-full bg-transparent absolute bottom-0 z-0 pointer-events-none"></div>
    </div>
  );
}

export default App;