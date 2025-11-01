import React, { useState, useContext } from 'react';
import { AppContext } from '../../contexts/AppContext';
import { PencilIcon } from '../../components/icons/PencilIcon';
import { TrashIcon } from '../../components/icons/TrashIcon';
import { PlusIcon } from '../../components/icons/PlusIcon';
import type { Banner } from '../../types';
import { BannerForm } from '../../components/admin/BannerForm';

export const BannerManagementPage: React.FC = () => {
    const { banners, deleteBanner } = useContext(AppContext);
    const [editingBanner, setEditingBanner] = useState<Banner | null>(null);
    const [isFormOpen, setIsFormOpen] = useState(false);

    const handleEdit = (banner: Banner) => {
        setEditingBanner(banner);
        setIsFormOpen(true);
    };
    
    const handleAddNew = () => {
        setEditingBanner(null);
        setIsFormOpen(true);
    };

    const handleCloseForm = () => {
        setIsFormOpen(false);
        setEditingBanner(null);
    };
    
    const handleDelete = (bannerId: number) => {
        if (window.confirm('هل أنت متأكد من حذف هذا البنر؟')) {
            deleteBanner(bannerId);
        }
    };

    if (isFormOpen) {
        return <BannerForm banner={editingBanner} onDone={handleCloseForm} />;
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
                <h1 className="text-2xl font-bold text-gray-800">إدارة البنرات</h1>
            </div>
            <div className="space-y-3">
                {banners.map((banner) => (
                    <div key={banner.id} className="bg-white/60 p-3 rounded-lg shadow-sm flex items-center gap-4">
                        <img src={banner.imageUrl} alt={banner.title} className="w-24 h-16 rounded-md object-cover" />
                        <div className="flex-1 text-right">
                            <p className="font-semibold">{banner.title}</p>
                            <p className="text-sm text-gray-500">{banner.subtitle}</p>
                        </div>
                        <div className="flex gap-2">
                            <button onClick={() => handleEdit(banner)} className="p-2 text-blue-500 hover:bg-blue-500/10 rounded-full"><PencilIcon className="w-5 h-5" /></button>
                            <button onClick={() => handleDelete(banner.id)} className="p-2 text-red-500 hover:bg-red-500/10 rounded-full"><TrashIcon className="w-5 h-5" /></button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};