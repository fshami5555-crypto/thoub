import React from 'react';
import { HomeIcon } from './icons/HomeIcon';
import { CategoryIcon } from './icons/CategoryIcon';
import { HeartIcon } from './icons/HeartIcon';
import { UserIcon } from './icons/UserIcon';
import { AdminIcon } from './icons/AdminIcon';

export type Page = 'home' | 'categories' | 'favorites' | 'profile' | 'admin';

interface BottomNavProps {
  activePage: Page;
  onNavigate: (page: Page) => void;
  isAdmin: boolean;
}

const NavItem: React.FC<{
  icon: React.ElementType;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon: Icon, label, isActive, onClick }) => {
  const activeClasses = "text-[#af654f]";
  const inactiveClasses = "text-gray-500 hover:text-[#af654f]";
  return (
    <button onClick={onClick} className={`flex flex-col items-center gap-1 transition-colors ${isActive ? activeClasses : inactiveClasses}`}>
      <Icon className="w-6 h-6" />
      <span className="text-xs font-medium">{label}</span>
    </button>
  );
};

export const BottomNav: React.FC<BottomNavProps> = ({ activePage, onNavigate, isAdmin }) => {

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#eee7dd]/80 backdrop-blur-sm shadow-[0_-2px_5px_rgba(0,0,0,0.05)] px-4 py-2 z-20">
      <div className="flex justify-around items-center max-w-lg mx-auto">
        <NavItem icon={HomeIcon} label="الرئيسية" isActive={activePage === 'home'} onClick={() => onNavigate('home')} />
        <NavItem icon={CategoryIcon} label="الأصناف" isActive={activePage === 'categories'} onClick={() => onNavigate('categories')} />
        <NavItem icon={HeartIcon} label="المفضلة" isActive={activePage === 'favorites'} onClick={() => onNavigate('favorites')} />
        <NavItem icon={UserIcon} label="حسابي" isActive={activePage === 'profile'} onClick={() => onNavigate('profile')} />
        {isAdmin && (
            <NavItem icon={AdminIcon} label="الإدارة" isActive={activePage === 'admin'} onClick={() => onNavigate('admin')} />
        )}
      </div>
    </nav>
  );
};