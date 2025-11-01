import React from 'react';
import { ArrowRightIcon } from './icons/ArrowRightIcon';
import { LocationIcon } from './icons/LocationIcon';

interface HeaderProps {
  showBackButton?: boolean;
  onBack?: () => void;
}


export const Header: React.FC<HeaderProps> = ({ showBackButton = false, onBack }) => {
  const locationUrl = "https://maps.app.goo.gl/A86gqSD31jgZxyJs6";
  
  return (
    <header className="sticky top-0 bg-[#eee7dd]/80 backdrop-blur-sm z-10 px-4 py-3 shadow-sm">
      <div className="flex justify-between items-center">
        
        {/* Right-aligned Title & Logo */}
        <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-[#af654f] whitespace-nowrap">ثوب ليلة الحنة للمطرزات الشرقية</h1>
            <img src="https://i.ibb.co/2YSmVW3g/image.png" alt="Logo" className="w-8 h-8"/>
        </div>
        
        {/* Left-aligned Icon */}
        <div className="w-10 h-10 flex items-center justify-center">
          {showBackButton && onBack ? (
             <button onClick={onBack} className="p-2 rounded-full hover:bg-[#af654f]/10 transition-colors" aria-label="العودة">
                <ArrowRightIcon className="w-6 h-6 text-[#af654f]"/>
             </button>
          ) : (
            <a 
              href={locationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full hover:bg-[#af654f]/10 transition-colors"
              aria-label="عرض الموقع على الخريطة"
            >
              <LocationIcon className="w-6 h-6 text-[#af654f]" />
            </a>
          )}
        </div>
      </div>
    </header>
  );
};