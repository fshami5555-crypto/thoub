import React, { useState, useContext } from 'react';
import { AppContext } from '../../contexts/AppContext';
import type { Banner } from '../../types';

interface BannerFormProps {
    banner: Banner | null;
    onDone: () => void;
}

const initialBannerState: Omit<Banner, 'id'> = {
    imageUrl: '',
    title: '',
    subtitle: '',
};

export const BannerForm: React.FC<BannerFormProps> = ({ banner, onDone }) => {
    const { addBanner, updateBanner } = useContext(AppContext);
    const [formData, setFormData] = useState<Omit<Banner, 'id'>>(banner || initialBannerState);
    const isEditing = banner !== null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({...prev, [name]: value}));
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (formData.imageUrl.trim() && formData.title.trim()) {
            if (isEditing && banner) {
                updateBanner({ ...formData, id: banner.id });
            } else {
                addBanner(formData);
            }
            onDone();
        }
    };
    
    return (
        <div className="p-4 animate-fade-in pb-20">
            <h1 className="text-2xl font-bold text-gray-800 mb-6 text-right">{isEditing ? 'تعديل البنر' : 'إضافة بنر جديد'}</h1>
            <form onSubmit={handleSubmit} className="space-y-4 text-right">
                
                <div className="bg-white/60 p-4 rounded-lg shadow-sm">
                    <label className="block font-semibold mb-1">رابط الصورة</label>
                    <input type="text" name="imageUrl" value={formData.imageUrl} onChange={handleChange} className="w-full p-2 border rounded" required />
                </div>
                 <div className="bg-white/60 p-4 rounded-lg shadow-sm">
                    <label className="block font-semibold mb-1">العنوان الرئيسي</label>
                    <input type="text" name="title" value={formData.title} onChange={handleChange} className="w-full p-2 border rounded" required />
                </div>
                 <div className="bg-white/60 p-4 rounded-lg shadow-sm">
                    <label className="block font-semibold mb-1">العنوان الفرعي</label>
                    <input type="text" name="subtitle" value={formData.subtitle} onChange={handleChange} className="w-full p-2 border rounded" />
                </div>
                
                <div className="flex gap-4 pt-4">
                     <button type="button" onClick={onDone} className="flex-1 bg-gray-500 text-white py-2 rounded-lg hover:bg-gray-600 transition-colors">
                        إلغاء
                    </button>
                    <button type="submit" className="flex-1 bg-[#af654f] text-white py-2 rounded-lg hover:bg-[#9a543f] transition-colors">
                        {isEditing ? 'حفظ التعديلات' : 'إضافة البنر'}
                    </button>
                </div>
            </form>
        </div>
    );
};