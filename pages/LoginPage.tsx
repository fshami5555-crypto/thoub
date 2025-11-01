import React, { useState, useContext, useEffect } from 'react';
import { AppContext } from '../contexts/AppContext';

export const LoginPage: React.FC = () => {
    const { login, loginBackgrounds } = useContext(AppContext);
    const [name, setName] = useState('');
    const [countryCode, setCountryCode] = useState('+971');
    const [phone, setPhone] = useState('');
    const [backgroundUrl, setBackgroundUrl] = useState('');

    useEffect(() => {
        if (loginBackgrounds && loginBackgrounds.length > 0) {
            const randomIndex = Math.floor(Math.random() * loginBackgrounds.length);
            setBackgroundUrl(loginBackgrounds[randomIndex].imageUrl);
        } else {
            // Fallback to default background color if no images are available
            setBackgroundUrl('');
        }
    }, [loginBackgrounds]);
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (name.trim() && phone.trim().length === 9) {
            login({ name, phone: `${countryCode}${phone.trim()}` });
        }
    };
    
    return (
        <div 
            className="min-h-screen bg-[#eee7dd] flex flex-col justify-center items-center p-4 bg-cover bg-center transition-all duration-1000"
            style={{ backgroundImage: backgroundUrl ? `url(${backgroundUrl})` : 'none' }}
        >
            <div className="absolute inset-0 bg-black/40 z-0"></div>
            <div className="relative z-10 w-full max-w-sm mx-auto text-center">
                <div className="flex justify-center items-center gap-3 mb-8">
                    <img src="https://i.ibb.co/2YSmVW3g/image.png" alt="Logo" className="w-12 h-12"/>
                    <h1 className="text-3xl font-bold text-white [text-shadow:_0_2px_4px_rgb(0_0_0_/_60%)]">ثوب ليلة الحنة للمطرزات الشرقية</h1>
                </div>

                <div className="bg-white/50 backdrop-blur-sm rounded-xl shadow-lg p-8">
                    <h2 className="text-2xl font-semibold text-gray-700 mb-6">تسجيل الدخول / إنشاء حساب</h2>
                    <form onSubmit={handleSubmit} className="space-y-6 text-right">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-600 mb-2">الاسم</label>
                            <input 
                                id="name"
                                type="text" 
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full px-4 py-3 bg-white/70 border border-gray-200 rounded-lg focus:ring-[#af654f] focus:border-[#af654f] transition"
                                placeholder="ادخل اسمك"
                                required
                            />
                        </div>
                         <div>
                            <label htmlFor="phone" className="block text-sm font-medium text-gray-600 mb-2">رقم الهاتف</label>
                            <div className="flex gap-2" dir="ltr">
                                <select 
                                    value={countryCode}
                                    onChange={(e) => setCountryCode(e.target.value)}
                                    className="px-3 py-3 bg-white/70 border border-gray-200 rounded-lg focus:ring-[#af654f] focus:border-[#af654f] transition"
                                    aria-label="Country code"
                                >
                                    <option value="+971">🇦🇪 +971</option>
                                    <option value="+962">🇯🇴 +962</option>
                                </select>
                                <input 
                                    id="phone"
                                    type="tel" 
                                    value={phone}
                                    onChange={(e) => {
                                        const numericValue = e.target.value.replace(/[^0-9]/g, '');
                                        if (numericValue.length <= 9) {
                                            setPhone(numericValue);
                                        }
                                    }}
                                    className="w-full px-4 py-3 bg-white/70 border border-gray-200 rounded-lg focus:ring-[#af654f] focus:border-[#af654f] transition"
                                    placeholder="501234567"
                                    required
                                    pattern="\d{9}"
                                    title="الرجاء إدخال 9 أرقام"
                                />
                            </div>
                        </div>
                        <button 
                            type="submit"
                            className="w-full bg-[#af654f] text-white py-3 rounded-lg text-lg font-semibold hover:bg-[#9a543f] transition-colors duration-300 shadow-lg hover:shadow-xl disabled:bg-gray-400"
                            disabled={!name.trim() || phone.trim().length !== 9}
                        >
                            دخول
                        </button>
                    </form>
                </div>
                <p className="text-xs text-gray-200 mt-4 [text-shadow:_0_1px_2px_rgb(0_0_0_/_80%)]">
                    بتسجيلك، فإنك تحصل على كوبون خصم بقيمة 100 درهم!
                </p>
            </div>
        </div>
    );
};