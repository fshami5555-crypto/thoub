import React, { useContext, useState, useEffect } from 'react';
import { AppContext } from '../contexts/AppContext';
import { ProductCard } from '../components/ProductCard';
import type { Product, User } from '../types';
import { EyeIcon } from '../components/icons/EyeIcon';
import { WhatsappIcon } from '../components/icons/WhatsappIcon';
import { DiscountIcon } from '../components/icons/DiscountIcon';
import { TruckIcon } from '../components/icons/TruckIcon';


interface HomePageProps {
  onProductClick: (product: Product) => void;
}

const CouponCountdown: React.FC<{ user: User }> = ({ user }) => {
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
    });
    const [isExpired, setIsExpired] = useState(false);

    useEffect(() => {
        const expirationDateString = localStorage.getItem(`couponExpiration_${user.phone}`);
        if (!expirationDateString) {
            setIsExpired(true);
            return;
        }

        const expirationDate = new Date(expirationDateString);

        const calculateTimeLeft = () => {
            const now = new Date();
            const distance = expirationDate.getTime() - now.getTime();

            if (distance < 0) {
                if(timer) clearInterval(timer);
                setIsExpired(true);
                setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
                return false;
            }

            setTimeLeft({
                days: Math.floor(distance / (1000 * 60 * 60 * 24)),
                hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
                seconds: Math.floor((distance % (1000 * 60)) / 1000),
            });
            return true;
        };
        
        if (!calculateTimeLeft()) return;

        const timer = setInterval(calculateTimeLeft, 1000);

        return () => clearInterval(timer);
    }, [user.phone]);

    if (isExpired) {
        return null;
    }

    const TimeBlock: React.FC<{ value: number; label: string }> = ({ value, label }) => (
        <div className="flex flex-col items-center min-w-[40px]">
            <span className="text-2xl font-bold text-white bg-[#af654f]/90 rounded-md px-2 py-1 shadow-inner tabular-nums">
                {String(value).padStart(2, '0')}
            </span>
            <span className="text-xs text-[#6e4a3f] mt-1 font-medium">{label}</span>
        </div>
    );

    return (
        <section className="px-4 -mt-2 mb-4">
            <div className="bg-gradient-to-t from-[#eee7dd] to-[#f5f0e8] rounded-lg shadow-md p-4 text-center border border-white/50">
                <h3 className="font-semibold text-[#6e4a3f] mb-3 text-sm">
                    باقي للاستفادة من كوبون 100 درهم الخاص بك
                </h3>
                <div className="flex justify-center items-center gap-2 md:gap-4" dir="ltr">
                    <TimeBlock value={timeLeft.days} label="أيام" />
                    <span className="text-2xl font-bold text-[#af654f]">:</span>
                    <TimeBlock value={timeLeft.hours} label="ساعات" />
                    <span className="text-2xl font-bold text-[#af654f]">:</span>
                    <TimeBlock value={timeLeft.minutes} label="دقائق" />
                    <span className="text-2xl font-bold text-[#af654f]">:</span>
                    <TimeBlock value={timeLeft.seconds} label="ثواني" />
                </div>
            </div>
        </section>
    );
};

const HowToBuySteps: React.FC = () => {
    const steps = [
        { 
            icon: EyeIcon, 
            title: 'تصفح المنتجات',
            description: 'اكتشفي تشكيلتنا الواسعة من الأثواب والمطرزات الأصيلة.'
        },
        { 
            icon: WhatsappIcon, 
            title: 'تواصل معنا بكبسة زر',
            description: 'لديكِ استفسار؟ فريقنا جاهز لمساعدتك عبر واتساب مباشرة.'
        },
        { 
            icon: DiscountIcon, 
            title: 'احصل على خصمك',
            description: 'لا تنسي استخدام كوبون الخصم الخاص بكِ عند الطلب للحصول على أفضل سعر.'
        },
        { 
            icon: TruckIcon, 
            title: 'توصيل مجاني، واستلم طلبك',
            description: 'نصلكِ أينما كنتِ في الإمارات مع خدمة توصيل سريعة ومجانية.'
        },
    ];

    return (
        <section className="px-4 my-8">
            <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">كيفية الشراء في 4 خطوات بسيطة</h2>
            <div className="relative pr-8 max-w-md mx-auto">
                {/* Vertical Timeline */}
                <div className="absolute h-full border-r-2 border-dashed border-[#af654f]/50 top-0 right-4"></div>
                
                <div className="space-y-10">
                    {steps.map((step, index) => (
                        <div key={index} className="relative">
                            {/* Icon Circle */}
                            <div className="absolute -right-[19px] top-0 w-11 h-11 bg-[#af654f] rounded-full flex items-center justify-center text-white shadow-md z-10 ring-4 ring-[#eee7dd]">
                                <step.icon className="w-6 h-6" />
                            </div>
                            
                            {/* Content */}
                            <div className="mr-10 pt-1.5">
                                <h3 className="text-lg font-bold text-gray-800">{step.title}</h3>
                                <p className="mt-1 text-gray-600 text-sm leading-relaxed">{step.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};


export const HomePage: React.FC<HomePageProps> = ({ onProductClick }) => {
  const { products, banners, user } = useContext(AppContext);
  const heroBanner = banners.length > 0 ? banners[0] : null;
  const [hasCoupon, setHasCoupon] = useState(false);

  useEffect(() => {
    if (user) {
        const couponKey = `hasCoupon_${user.phone}`;
        const expirationKey = `couponExpiration_${user.phone}`;
        const couponExists = localStorage.getItem(couponKey) === 'true';
        const expirationDateString = localStorage.getItem(expirationKey);
        
        if (couponExists && expirationDateString) {
            if (new Date(expirationDateString) > new Date()) {
                setHasCoupon(true);
            } else {
                setHasCoupon(false);
            }
        } else {
             setHasCoupon(false);
        }
    } else {
        setHasCoupon(false);
    }
  }, [user]);

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      {heroBanner && (
        <section className="relative w-full h-64 overflow-hidden mb-4 shadow-lg">
          <img 
            src={heroBanner.imageUrl} 
            alt={heroBanner.title} 
            className="w-full h-full object-cover" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-6 right-6 text-white text-right p-4">
            <h2 className="text-3xl md:text-4xl font-bold [text-shadow:_0_2px_4px_rgb(0_0_0_/_50%)]">
              {heroBanner.title}
            </h2>
            <p className="mt-1 text-lg md:text-xl [text-shadow:_0_1px_3px_rgb(0_0_0_/_40%)]">
              {heroBanner.subtitle}
            </p>
          </div>
        </section>
      )}

      {hasCoupon && user && <CouponCountdown user={user} />}

      <HowToBuySteps />

      {/* Products Grid */}
      <section className="p-4">
         <h2 className="text-xl font-bold text-gray-800 mb-4 text-right">المنتجات</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {products.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onClick={() => onProductClick(product)} 
            />
          ))}
        </div>
        {products.length === 0 && (
          <div className="text-center py-10 text-gray-500">
            <p>لا توجد منتجات حاليًا.</p>
          </div>
        )}
      </section>
    </div>
  );
};