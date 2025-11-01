import React, { useState, useContext } from 'react';
import { AppContext } from '../../contexts/AppContext';
import { ProductForm } from '../../components/admin/ProductForm';
import { PencilIcon } from '../../components/icons/PencilIcon';
import { TrashIcon } from '../../components/icons/TrashIcon';
import { PlusIcon } from '../../components/icons/PlusIcon';
import type { Product } from '../../types';

export const ProductManagementPage: React.FC = () => {
    const { products, deleteProduct } = useContext(AppContext);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [isFormOpen, setIsFormOpen] = useState(false);

    const handleEdit = (product: Product) => {
        setEditingProduct(product);
        setIsFormOpen(true);
    };
    
    const handleAddNew = () => {
        setEditingProduct(null);
        setIsFormOpen(true);
    };

    const handleCloseForm = () => {
        setIsFormOpen(false);
        setEditingProduct(null);
    };
    
    const handleDelete = (productId: number) => {
        if (window.confirm('هل أنت متأكد من حذف هذا المنتج؟')) {
            deleteProduct(productId);
        }
    };

    if (isFormOpen) {
        return <ProductForm product={editingProduct} onDone={handleCloseForm} />;
    }

    return (
        <div className="p-4 animate-fade-in pb-20">
            <div className="flex justify-between items-center mb-6">
                <button 
                    onClick={handleAddNew}
                    className="bg-[#af654f] text-white p-2 rounded-full shadow-lg hover:bg-[#9a543f] transition-colors"
                >
                    <PlusIcon className="w-6 h-6" />
                </button>
                <h1 className="text-2xl font-bold text-gray-800">إدارة المنتجات</h1>
            </div>
            <div className="space-y-3">
                {products.map(product => (
                    <div key={product.id} className="bg-white/60 p-3 rounded-lg shadow-sm flex items-center gap-4">
                        <img src={product.imageUrl[0]} alt={product.name} className="w-16 h-16 rounded-md object-cover" />
                        <div className="flex-1 text-right">
                            <p className="font-semibold">{product.name}</p>
                            <p className="text-sm text-gray-500">{product.category}</p>
                        </div>
                        <div className="flex gap-2">
                            <button onClick={() => handleEdit(product)} className="p-2 text-blue-500 hover:bg-blue-500/10 rounded-full"><PencilIcon className="w-5 h-5" /></button>
                            <button onClick={() => handleDelete(product.id)} className="p-2 text-red-500 hover:bg-red-500/10 rounded-full"><TrashIcon className="w-5 h-5" /></button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};