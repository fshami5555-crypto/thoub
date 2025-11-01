import React from 'react';
import { XIcon } from './icons/XIcon';

interface PromoModalProps {
  onClose: () => void;
  onImageClick: () => void;
}

export const PromoModal: React.FC<PromoModalProps> = ({ onClose, onImageClick }) => {
  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="relative bg-[#eee7dd] rounded-lg shadow-2xl max-w-sm w-full">
        <button 
          onClick={onClose}
          className="absolute -top-3 -right-3 bg-white rounded-full p-1.5 shadow-lg text-gray-600 hover:scale-110 transition-transform"
          aria-label="إغلاق"
        >
          <XIcon className="w-6 h-6" />
        </button>
        <div 
          className="cursor-pointer"
          onClick={onImageClick}
          role="button"
          tabIndex={0}
          aria-label="الحصول على الكوبون والتسجيل"
        >
          <img 
            src="https://i.ibb.co/HfZSCDtW/97150611557.jpg" 
            alt="Coupon Offer" 
            className="rounded-lg w-full h-auto object-contain"
          />
        </div>
      </div>
    </div>
  );
};
