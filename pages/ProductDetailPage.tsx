import React, { useState } from 'react';
// Fix: Removed .ts extension from module path.
import type { Product } from '../types';
import { PhoneIcon } from '../components/icons/PhoneIcon';
import { WhatsappIcon } from '../components/icons/WhatsappIcon';
import { ShareIcon } from '../components/icons/ShareIcon';

interface ProductDetailPageProps {
  product: Product;
  onBack: () => void;
}

const CONTACT_PHONE = '+971506101557';
const WHATSAPP_LINK = `https://wa.me/971506101557`;

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ product }) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const handleShare = async () => {
    const shareData = {
      title: product.name,
      text: `شاهدي هذا المنتج الرائع: ${product.name}`,
      url: `${window.location.origin}${window.location.pathname}?productId=${product.id}`
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        // Fallback for browsers that don't support Web Share API
        await navigator.clipboard.writeText(shareData.url);
        alert('تم نسخ رابط المنتج!');
      }
    } catch (error) {
      console.error('Error sharing:', error);
      // Fallback if sharing fails
      await navigator.clipboard.writeText(shareData.url);
      alert('تم نسخ رابط المنتج!');
    }
  };

  return (
    <div className="animate-fade-in">
      {/* Image Gallery */}
      <div className="relative">
        <img src={product.imageUrl[selectedImageIndex]} alt={`${product.name} - view ${selectedImageIndex + 1}`} className="w-full h-80 object-cover" />
      </div>
      {product.imageUrl.length > 1 && (
        <div className="flex justify-center gap-2 p-2 bg-[#eee7dd]">
          {product.imageUrl.map((src, index) => (
            <button key={index} onClick={() => setSelectedImageIndex(index)}>
              <img 
                src={src} 
                alt={`Thumbnail ${index + 1}`}
                className={`w-16 h-16 object-cover rounded-md cursor-pointer border-2 ${selectedImageIndex === index ? 'border-[#af654f]' : 'border-transparent'}`}
              />
            </button>
          ))}
        </div>
      )}

      <div className="p-4">
        <div className="flex justify-between items-start">
            <h1 className="text-3xl font-bold text-gray-800 text-right">{product.name}</h1>
            <button 
                onClick={handleShare}
                className="p-2 rounded-full hover:bg-[#af654f]/10 transition-colors flex-shrink-0 ml-2" 
                aria-label="مشاركة المنتج"
            >
                <ShareIcon className="w-6 h-6 text-[#af654f]"/>
            </button>
        </div>
        
        {/* Description */}
        <div className="prose text-gray-600 text-right leading-relaxed mt-4">
          <h2 className="text-lg font-semibold text-gray-800 mb-2">الوصف</h2>
          <p>{product.description}</p>
        </div>

        {/* Colors */}
        {product.colors && product.colors.length > 0 && (
          <div className="mt-6 text-right">
            <h2 className="text-lg font-semibold text-gray-800 mb-2">الألوان المتوفرة</h2>
            <div className="flex justify-end gap-3">
              {product.colors.map(color => (
                <div key={color} className="w-8 h-8 rounded-full shadow border-2 border-white" style={{ backgroundColor: color }} title={color}></div>
              ))}
            </div>
          </div>
        )}

        {/* Specifications */}
        {product.specifications && (
          <div className="mt-6 text-right">
            <h2 className="text-lg font-semibold text-gray-800 mb-2">المواصفات</h2>
            <div className="bg-white/50 rounded-lg p-3 text-sm">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className="flex justify-between py-2 border-b last:border-b-0">
                  <span className="text-gray-800">{value}</span>
                  <span className="font-semibold text-gray-600">{key}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Contact */}
        <div className="mt-8 border-t pt-6">
          <h2 className="text-lg font-semibold text-center text-gray-800 mb-4">للاستفسار وطلب السعر</h2>
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href={`tel:${CONTACT_PHONE}`}
              className="flex-1 flex items-center justify-center gap-3 bg-[#af654f] text-white py-3 rounded-lg text-lg font-semibold hover:bg-[#9a543f] transition-colors duration-300 shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#af654f]"
            >
              <PhoneIcon className="w-6 h-6"/>
              <span>اتصال</span>
            </a>
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-3 bg-[#25D366] text-white py-3 rounded-lg text-lg font-semibold hover:bg-[#1DAA54] transition-colors duration-300 shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#25D366]"
            >
              <WhatsappIcon className="w-6 h-6"/>
              <span>واتساب</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};