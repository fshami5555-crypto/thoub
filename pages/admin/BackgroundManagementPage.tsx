import React, { useState, useContext } from 'react';
import { AppContext } from '../../contexts/AppContext';
import { TrashIcon } from '../../components/icons/TrashIcon';
import { PlusIcon } from '../../components/icons/PlusIcon';
import { BackgroundForm } from '../../components/admin/BackgroundForm';

export const BackgroundManagementPage: React.FC = () => {
    const { loginBackgrounds, deleteLoginBackground } = useContext(AppContext);
    const [isFormOpen, setIsFormOpen] = useState(false);

    const handleAddNew = () => {
        setIsFormOpen(true);
    };

    const handleCloseForm = () => {
        setIsFormOpen(false);
    };
    
    const handleDelete = (id: number) => {
        if (window.confirm('هل أنت متأكد من حذف هذه الخلفية؟')) {
            deleteLoginBackground(id);
        }
    };

    if (isFormOpen) {
        return <BackgroundForm onDone={handleCloseForm} />;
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
                <h1 className="text-2xl font-bold text-gray-800">إدارة الخلفيات</h1>
            </div>
            <div className="space-y-3">
                {loginBackgrounds.map((bg) => (
                    <div key={bg.id} className="bg-white/60 p-3 rounded-lg shadow-sm flex items-center gap-4">
                        <img src={bg.imageUrl} alt="Background thumbnail" className="w-24 h-16 rounded-md object-cover" />
                        <div className="flex-1 text-right overflow-hidden">
                            <p className="text-sm text-gray-600 truncate">{bg.imageUrl}</p>
                        </div>
                        <div className="flex gap-2">
                            <button onClick={() => handleDelete(bg.id)} className="p-2 text-red-500 hover:bg-red-500/10 rounded-full"><TrashIcon className="w-5 h-5" /></button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};