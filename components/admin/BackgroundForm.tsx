import React, { useState, useContext } from 'react';
import { AppContext } from '../../contexts/AppContext';

interface BackgroundFormProps {
    onDone: () => void;
}

export const BackgroundForm: React.FC<BackgroundFormProps> = ({ onDone }) => {
    const { addLoginBackground } = useContext(AppContext);
    const [imageUrl, setImageUrl] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (imageUrl.trim()) {
            addLoginBackground(imageUrl.trim());
            onDone();
        }
    };
    
    return (
        <div className="p-4 animate-fade-in pb-20">
            <h1 className="text-2xl font-bold text-gray-800 mb-6 text-right">إضافة خلفية جديدة</h1>
            <form onSubmit={handleSubmit} className="space-y-4 text-right">
                
                <div className="bg-white/60 p-4 rounded-lg shadow-sm">
                    <label className="block font-semibold mb-1">رابط الصورة</label>
                    <input 
                        type="text" 
                        name="imageUrl" 
                        value={imageUrl} 
                        onChange={(e) => setImageUrl(e.target.value)} 
                        className="w-full p-2 border rounded" 
                        placeholder="https://example.com/image.jpg"
                        required 
                    />
                </div>
                
                <div className="flex gap-4 pt-4">
                     <button type="button" onClick={onDone} className="flex-1 bg-gray-500 text-white py-2 rounded-lg hover:bg-gray-600 transition-colors">
                        إلغاء
                    </button>
                    <button type="submit" className="flex-1 bg-[#af654f] text-white py-2 rounded-lg hover:bg-[#9a543f] transition-colors">
                        إضافة الخلفية
                    </button>
                </div>
            </form>
        </div>
    );
};