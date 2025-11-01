import React, { useContext } from 'react';
// Fix: Removed .ts extension from module path.
import type { Product } from '../types';
import { HeartIcon } from './icons/HeartIcon';
// Fix: Removed .tsx extension from module path.
import { AppContext } from '../contexts/AppContext';

interface ProductCardProps {
  product: Product;
  onClick: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  const { favorites, toggleFavorite } = useContext(AppContext);
  const isFavorite = favorites.includes(product.id);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(product.id);
  }

  return (
    <div 
      onClick={onClick}
      className="bg-white/50 rounded-lg shadow-sm overflow-hidden group transition-transform duration-300 hover:scale-105 hover:shadow-lg cursor-pointer"
      role="button"
      tabIndex={0}
      aria-label={`View details for ${product.name}`}
    >
      <div className="relative">
        {/* Fix: Use the first image from the imageUrl array. */}
        <img src={product.imageUrl[0]} alt={product.name} className="w-full h-40 object-cover" />
         <button 
           onClick={handleFavoriteClick}
           className="absolute top-2 right-2 bg-white/70 p-1.5 rounded-full hover:scale-110 transition-all duration-200"
           aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
         >
           <HeartIcon className={`w-5 h-5 ${isFavorite ? 'text-red-500 fill-current' : 'text-gray-500'}`}/>
         </button>
      </div>
      <div className="p-3 text-right">
        <h3 className="font-semibold text-sm text-gray-800 truncate">{product.name}</h3>
      </div>
    </div>
  );
};