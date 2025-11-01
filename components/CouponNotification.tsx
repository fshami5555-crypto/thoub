import React from 'react';

export const CouponNotification: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-[#eee7dd] p-8 rounded-2xl shadow-2xl text-center max-w-sm w-full border-4 border-white/50">
        <div className="text-5xl mb-4">🎉</div>
        <h2 className="text-2xl font-bold text-[#af654f]">لقد أصبح لديك كوبون!</h2>
        <p className="text-5xl font-bold text-gray-800 my-3">100 درهم</p>
        <p className="text-sm text-gray-600 mt-2">
          استمتع بالتسوق! يمكن استخدام الكوبون للشراء داخل المحل أو من خلال خدمة التوصيل.
        </p>
      </div>
    </div>
  );
};