import React, { useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import type { Product } from '../types';
import { ProductCard } from '../components/ProductCard';

interface CategoriesPageProps {
  onProductClick: (product: Product) => void;
}

export const CategoriesPage: React.FC<CategoriesPageProps> = ({ onProductClick }) => {
  const { products, categories } = useContext(AppContext);

  // Filter categories to only show those that have products
  const categoriesWithProducts = categories.filter(cat => products.some(p => p.category === cat));

  return (
    <div className="p-4 animate-fade-in pb-20">
      <h1 className="text-2xl font-bold text-gray-800 mb-6 text-right">الأصناف</h1>
      <div className="space-y-8">
        {categoriesWithProducts.map(category => {
          const categoryProducts = products.filter(p => p.category === category);
          if (categoryProducts.length === 0) return null;
          return (
            <section key={category}>
              <h2 className="text-xl font-semibold text-gray-700 mb-4 text-right">{category}</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {categoryProducts.map(product => (
                  <ProductCard key={product.id} product={product} onClick={() => onProductClick(product)} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};