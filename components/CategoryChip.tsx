
import React from 'react';

interface CategoryChipProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
}

export const CategoryChip: React.FC<CategoryChipProps> = ({ label, isActive, onClick }) => {
  const baseClasses = "px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-300";
  const activeClasses = "bg-[#af654f] text-white shadow-md";
  const inactiveClasses = "bg-white/60 text-[#af654f] hover:bg-white/90";

  return (
    <button 
      onClick={onClick}
      className={`${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}
    >
      {label}
    </button>
  );
};
