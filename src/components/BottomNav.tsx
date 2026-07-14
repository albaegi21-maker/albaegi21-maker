import React from 'react';
import { Home, MapPin, Sparkles, Award, User } from 'lucide-react';

interface BottomNavProps {
  currentTab: string;
  onChangeTab: (tab: string) => void;
  pointsBadge?: number; // optionally show point increments or badge
}

export default function BottomNav({ currentTab, onChangeTab }: BottomNavProps) {
  const navItems = [
    { id: 'home', label: '홈', icon: Home },
    { id: 'map', label: '지도', icon: MapPin },
    { id: 'ai', label: 'AI 분리배출', icon: Sparkles, highlight: true },
    { id: 'points', label: '포인트', icon: Award },
    { id: 'mypage', label: '마이페이지', icon: User }
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-100 shadow-[0_-4px_20px_rgba(0,0,0,0.04)] z-50 transition-all duration-300">
      <div className="max-w-md mx-auto px-4 h-18 flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          
          return (
            <button
              id={`nav-btn-${item.id}`}
              key={item.id}
              onClick={() => onChangeTab(item.id)}
              className="relative flex flex-col items-center justify-center py-1 px-3 min-w-[64px] transition-all duration-200 active:scale-95 group focus:outline-none"
            >
              {/* Material 3 active background indicator */}
              <div className={`relative flex items-center justify-center w-14 h-8 rounded-full mb-1 transition-all duration-300 ${
                isActive 
                  ? item.highlight 
                    ? 'bg-emerald-600 text-white shadow-md' 
                    : 'bg-emerald-100 text-emerald-900' 
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-800'
              }`}>
                <Icon className={`w-5 h-5 transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-105'}`} />
                
                {/* Custom dot indicator for AI highlight */}
                {item.highlight && !isActive && (
                  <span className="absolute top-1 right-3 flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                  </span>
                )}
              </div>
              <span className={`text-[10px] font-medium tracking-tight transition-colors duration-200 ${
                isActive ? 'text-emerald-900 font-bold' : 'text-gray-500'
              }`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
