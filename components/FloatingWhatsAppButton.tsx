import React, { useState } from 'react';
import { WhatsappIcon } from './icons/WhatsappIcon';
import { XIcon } from './icons/XIcon';
import { SendIcon } from './icons/SendIcon';

const WHATSAPP_NUMBER = '971506101557';
const WELCOME_MESSAGE = 'مرحبا بك في ثوب ليلة الحنة للمطرزات الشرقية! كيف يمكننا مساعدتك اليوم؟';

export const FloatingWhatsAppButton: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [message, setMessage] = useState('');

    const handleSend = () => {
        if (!message.trim()) return;
        const encodedMessage = encodeURIComponent(message);
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
        window.open(url, '_blank', 'noopener,noreferrer');
        setMessage('');
        setIsOpen(false);
    };

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    };

    if (isOpen) {
        return (
            <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 w-[350px] max-w-[calc(100vw-2rem)] h-[500px] bg-[#E5DDD5] rounded-xl shadow-2xl flex flex-col animate-fade-in origin-bottom-right transition-transform duration-300">
                {/* Header */}
                <header className="bg-[#075E54] text-white p-3 flex justify-between items-center rounded-t-xl">
                    <div className="flex items-center gap-3">
                        <img src="https://i.ibb.co/2YSmVW3g/image.png" alt="Logo" className="w-10 h-10 rounded-full" />
                        <div>
                            <h3 className="font-bold">ثوب ليلة الحنة</h3>
                            <p className="text-xs opacity-90">عادة يتم الرد خلال دقائق</p>
                        </div>
                    </div>
                    <button onClick={() => setIsOpen(false)} className="p-1 rounded-full hover:bg-white/20">
                        <XIcon className="w-5 h-5" />
                    </button>
                </header>
                
                {/* Chat Body */}
                <div className="flex-1 p-4 overflow-y-auto bg-cover bg-center" style={{backgroundImage: "url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')"}}>
                    <div className="flex justify-start">
                        <div className="bg-white rounded-lg rounded-tl-none p-3 max-w-[80%] shadow-sm">
                            <p className="text-sm text-gray-800">{WELCOME_MESSAGE}</p>
                            <p className="text-xs text-gray-400 text-left mt-1">{new Date().toLocaleTimeString('ar-AE', { hour: '2-digit', minute: '2-digit' })}</p>
                        </div>
                    </div>
                </div>

                {/* Footer Input */}
                <footer className="p-3 bg-[#f0f0f0] flex items-center gap-2 border-t border-gray-200">
                    <input
                        type="text"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="اكتب رسالتك هنا..."
                        className="flex-1 px-4 py-2 bg-white border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#075E54]"
                        dir="rtl"
                    />
                    <button 
                        onClick={handleSend}
                        className="bg-[#128C7E] text-white w-12 h-12 rounded-full flex items-center justify-center hover:bg-[#075E54] transition-colors shadow-md"
                        aria-label="إرسال"
                    >
                        <SendIcon className="w-6 h-6" />
                    </button>
                </footer>
            </div>
        );
    }

    return (
        <button
            onClick={() => setIsOpen(true)}
            className="fixed bottom-20 right-4 z-30 w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-xl hover:scale-110 hover:bg-[#1DAA54] transition-all duration-300 transform"
            aria-label="افتح دردشة واتساب"
        >
            <WhatsappIcon className="w-8 h-8" />
        </button>
    );
};