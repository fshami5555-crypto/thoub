import React, { useState, useContext } from 'react';
import { AppContext } from '../../contexts/AppContext';
import { TrashIcon } from '../../components/icons/TrashIcon';
import { PlusIcon } from '../../components/icons/PlusIcon';

export const CategoryManagementPage: React.FC = () => {
    const { categories, addCategory, deleteCategory } = useContext(AppContext);
    const [newCategory, setNewCategory] = useState('');

    const handleAddCategory = () => {
        if (newCategory.trim()) {
            addCategory(newCategory);
            setNewCategory('');
        }
    };
    
    const handleDeleteCategory = (category: string) => {
        if (window.confirm(`هل أنت متأكد من حذف الصنف "${category}"؟ لا يمكن حذف الصنف إذا كان مستخدماً في أي منتج.`)) {
            deleteCategory(category);
        }
    };

    return (
        <div className="p-4 animate-fade-in pb-20">
            <h1 className="text-2xl font-bold text-gray-800 mb-6 text-right">إدارة الأصناف</h1>
            
            {/* Add new category section */}
            <div className="bg-white/60 p-4 rounded-lg shadow-sm mb-6">
                 <label htmlFor="newCategory" className="block text-sm font-medium text-gray-600 mb-2 text-right">إضافة صنف جديد</label>
                 <div className="flex gap-2">
                     <input 
                        id="newCategory"
                        type="text" 
                        value={newCategory}
                        onChange={(e) => setNewCategory(e.target.value)}
                        className="flex-1 px-4 py-2 bg-white/70 border border-gray-200 rounded-lg focus:ring-[#af654f] focus:border-[#af654f] transition"
                        placeholder="اسم الصنف الجديد"
                    />
                     <button
                        onClick={handleAddCategory}
                        disabled={!newCategory.trim()}
                        className="bg-[#af654f] text-white p-2 rounded-lg shadow hover:bg-[#9a543f] transition-colors disabled:bg-gray-400"
                    >
                        <PlusIcon className="w-6 h-6" />
                    </button>
                 </div>
            </div>

            {/* List of categories */}
            <div className="space-y-3">
                {categories.length > 0 ? categories.map(category => (
                    <div key={category} className="bg-white/60 p-3 rounded-lg shadow-sm flex items-center justify-between">
                        <p className="font-semibold">{category}</p>
                        <button onClick={() => handleDeleteCategory(category)} className="p-2 text-red-500 hover:bg-red-500/10 rounded-full">
                            <TrashIcon className="w-5 h-5" />
                        </button>
                    </div>
                )) : (
                    <p className="text-center text-gray-500">لا توجد أصناف. قم بإضافة صنف جديد.</p>
                )}
            </div>
        </div>
    );
};