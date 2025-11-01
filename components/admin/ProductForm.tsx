import React, { useState, useContext } from 'react';
import { AppContext } from '../../contexts/AppContext';
import type { Product } from '../../types';
import { PlusIcon } from '../icons/PlusIcon';
import { XIcon } from '../icons/XIcon';

interface ProductFormProps {
    product: Product | null;
    onDone: () => void;
}

const colorPalette = [
    '#FFFFFF', '#000000', '#C0392B', '#E74C3C', '#8E44AD', '#2980B9',
    '#1ABC9C', '#2ECC71', '#F1C40F', '#E67E22', '#BDC3C7', '#7F8C8D'
];

const initialProductState: Omit<Product, 'id'> = {
    name: '',
    price: 0,
    imageUrl: [],
    category: '',
    description: '',
    colors: [],
    specifications: {},
};

type FormDataState = Omit<Product, 'id' | 'specifications' | 'price'> & {
    price: string | number;
    specifications: string;
};

export const ProductForm: React.FC<ProductFormProps> = ({ product, onDone }) => {
    const { addProduct, updateProduct, categories } = useContext(AppContext);
    
    const getInitialState = (): FormDataState => {
        const firstCategory = categories.length > 0 ? categories[0] : '';
        if (product) {
            return {
                ...product,
                price: product.price,
                specifications: JSON.stringify(product.specifications, null, 2),
            };
        }
        return {
            ...initialProductState,
            category: firstCategory,
            price: '',
            specifications: '{}',
        };
    };

    const [formData, setFormData] = useState<FormDataState>(getInitialState());
    
    const isEditing = product !== null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({...prev, [name]: value}));
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const files = Array.from(e.target.files);
            files.forEach(file => {
                if (file instanceof Blob) {
                    const reader = new FileReader();
                    reader.onloadend = () => {
                        setFormData(prev => ({
                            ...prev,
                            imageUrl: [...prev.imageUrl, reader.result as string]
                        }));
                    };
                    reader.readAsDataURL(file);
                }
            });
        }
    };

    const handleRemoveImage = (index: number) => {
        setFormData(prev => ({
            ...prev,
            imageUrl: prev.imageUrl.filter((_, i) => i !== index)
        }));
    };
    
     const handleColorSelect = (selectedColor: string) => {
        setFormData(prev => {
            const newColors = prev.colors.includes(selectedColor)
                ? prev.colors.filter(c => c !== selectedColor)
                : [...prev.colors, selectedColor];
            return { ...prev, colors: newColors };
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (formData.imageUrl.length === 0) {
                alert("الرجاء إضافة صورة واحدة على الأقل للمنتج.");
                return;
            }

            const productData = {
                name: formData.name,
                price: Number(formData.price),
                category: formData.category,
                description: formData.description,
                imageUrl: formData.imageUrl,
                colors: formData.colors,
                specifications: JSON.parse(formData.specifications || '{}'),
            };

            if(isEditing && product) {
                updateProduct({ ...productData, id: product.id });
            } else {
                addProduct(productData);
            }
            onDone();

        } catch(error) {
            console.error("Error saving product:", error);
            alert("خطأ في حفظ المنتج. يرجى التحقق من حقل المواصفات (يجب أن يكون بصيغة JSON صحيحة).");
        }
    };
    
    return (
        <div className="p-4 animate-fade-in pb-20">
            <h1 className="text-2xl font-bold text-gray-800 mb-6 text-right">{isEditing ? 'تعديل المنتج' : 'إضافة منتج جديد'}</h1>
            <form onSubmit={handleSubmit} className="space-y-4 text-right">
                
                <div className="bg-white/60 p-4 rounded-lg shadow-sm">
                    <label className="block font-semibold mb-1">اسم المنتج</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full p-2 border rounded" required />
                </div>
                 <div className="bg-white/60 p-4 rounded-lg shadow-sm">
                    <label className="block font-semibold mb-1">السعر</label>
                    <input type="number" name="price" value={formData.price} onChange={handleChange} className="w-full p-2 border rounded" required />
                </div>
                 <div className="bg-white/60 p-4 rounded-lg shadow-sm">
                    <label className="block font-semibold mb-1">الصنف</label>
                    <select name="category" value={formData.category} onChange={handleChange} className="w-full p-2 border rounded" required>
                        {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                    </select>
                </div>
                <div className="bg-white/60 p-4 rounded-lg shadow-sm">
                    <label className="block font-semibold mb-1">الوصف</label>
                    <textarea name="description" value={formData.description} onChange={handleChange} rows={4} className="w-full p-2 border rounded" required />
                </div>
                <div className="bg-white/60 p-4 rounded-lg shadow-sm">
                    <label className="block font-semibold mb-1">صور المنتج</label>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mt-2">
                        {formData.imageUrl.map((url, index) => (
                            <div key={index} className="relative group">
                                <img src={url} alt={`Preview ${index + 1}`} className="w-full h-24 object-cover rounded-md" />
                                <button
                                    type="button"
                                    onClick={() => handleRemoveImage(index)}
                                    className="absolute top-1 right-1 bg-black/50 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <XIcon className="w-4 h-4" />
                                </button>
                            </div>
                        ))}
                         <label className="w-full h-24 flex items-center justify-center border-2 border-dashed rounded-md cursor-pointer hover:bg-gray-100/50">
                            <input type="file" multiple accept="image/*" onChange={handleImageChange} className="hidden" />
                            <div className="text-center text-gray-500">
                                <PlusIcon className="w-8 h-8 mx-auto"/>
                                <span className="text-xs">إضافة صور</span>
                            </div>
                        </label>
                    </div>
                </div>
                <div className="bg-white/60 p-4 rounded-lg shadow-sm">
                    <label className="block font-semibold mb-1">الألوان المتوفرة</label>
                    <div className="flex flex-wrap gap-3 mt-2">
                        {colorPalette.map(color => (
                            <button
                                type="button"
                                key={color}
                                onClick={() => handleColorSelect(color)}
                                className={`w-10 h-10 rounded-full border-2 transition-all duration-200 ${formData.colors.includes(color) ? 'ring-2 ring-offset-2 ring-[#af654f]' : 'ring-0'} ${color === '#FFFFFF' ? 'border-gray-300' : 'border-transparent'}`}
                                style={{ backgroundColor: color }}
                                aria-label={`Select color ${color}`}
                            />
                        ))}
                    </div>
                </div>
                 <div className="bg-white/60 p-4 rounded-lg shadow-sm">
                    <label className="block font-semibold mb-1">المواصفات (بصيغة JSON)</label>
                    <textarea name="specifications" value={formData.specifications} onChange={handleChange} rows={5} className="w-full p-2 border rounded" style={{ direction: 'ltr', textAlign: 'left' }} />
                </div>
                
                <div className="flex gap-4 pt-4">
                     <button type="button" onClick={onDone} className="flex-1 bg-gray-500 text-white py-2 rounded-lg hover:bg-gray-600 transition-colors">
                        إلغاء
                    </button>
                    <button type="submit" className="flex-1 bg-[#af654f] text-white py-2 rounded-lg hover:bg-[#9a543f] transition-colors">
                        {isEditing ? 'حفظ التعديلات' : 'إضافة المنتج'}
                    </button>
                </div>
            </form>
        </div>
    );
};