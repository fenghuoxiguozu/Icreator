import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="pt-12 px-6 pb-4 flex justify-between items-center z-10">
      <div className="flex items-center gap-3">
        <div className="relative">
          <img 
            alt="User Avatar" 
            className="w-10 h-10 rounded-full border-2 border-primary/30 p-0.5 object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEB13IR3DRJMgsTtv7Mcw0a8_F8L7YbuKCg8cjJL3TI36mYyAvDJziOq2FCnrbDbABoolGB78_f-SbM4lpKQcpXXzqyMxKcu1N87EEKn7-lqnST-VIb2Dj4n1VRXp7EqYzv-NdGEp3D60D7VB8XWC2B9exgBmzlMdLqN7b5PLAAPxxAvg57bpdUSL1d2iY5GhwH-1kojtiSu0jaQUHSj-9_p7vb1WhMO3M-xTf86ShSIzRmn192TiJTQPjAA_zw0N7nSEs0jz65jJD" 
          />
          <div className="absolute -bottom-1 -right-1 bg-yellow-400 text-black text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-background-light">
            VIP
          </div>
        </div>
        <div>
          <h1 className="text-sm font-medium text-gray-500 dark:text-gray-400">晚上好,</h1>
          <p className="text-lg font-bold">创意大师 Alex</p>
        </div>
      </div>
      <div className="w-20 h-8 rounded-full border border-gray-300 flex items-center justify-center gap-3 bg-white/50 backdrop-blur-sm">
        <div className="w-1 h-1 rounded-full bg-black/80"></div>
        <div className="w-2 h-2 rounded-full border-2 border-black/80"></div>
      </div>
    </header>
  );
};