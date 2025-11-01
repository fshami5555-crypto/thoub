import React from 'react';
import { CartIcon } from '../components/icons/CartIcon';

export const CartPage: React.FC = () => {
    return (
        <div className="p-4 animate-fade-in pb-20">
            <h1 className="text-2xl font-bold text-gray-800 mb-6 text-right">سلة التسوق</h1>
            <div className="text-center text-gray-500 mt-20 flex flex-col items-center gap-4">
                <CartIcon className="w-16 h-16 text-gray-300" />
                <p className="text-lg">سلة التسوق فارغة</p>
                <p>لم تقم بإضافة أي منتجات بعد</p>
            </div>
        </div>
    );
};