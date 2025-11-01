import React, { useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import type { Product } from '../types';
import { ProductCard } from '../components/ProductCard';
import { HeartIcon } from '../components/icons/HeartIcon';

interface FavoritesPageProps {
  onProductClick: (product: Product) => void;
}

export const FavoritesPage: React.FC<FavoritesPageProps> = ({ onProductClick }) => {
  const { products, favorites } = useContext(AppContext);

  const favoriteProducts = products.filter(product => favorites.includes(product.id));

  return (
    <div className="p-4 animate-fade-in pb-20">
      <h1 className="text-2xl font-bold text-gray-800 mb-6 text-right">المفضلة</h1>
      {favoriteProducts.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {favoriteProducts.map(product => (
            <ProductCard key={product.id} product={product} onClick={() => onProductClick(product)} />
          ))}
        </div>
      ) : (
        <div className="text-center text-gray-500 mt-20 flex flex-col items-center gap-4">
          <HeartIcon className="w-16 h-16 text-gray-300" />
          <p className="text-lg">قائمة المفضلة فارغة</p>
          <p>أضف منتجاتك المفضلة بالضغط على أيقونة القلب</p>
        </div>
      )}
    </div>
  );
};