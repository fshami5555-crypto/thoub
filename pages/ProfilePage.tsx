import React, { useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { LogoutIcon } from '../components/icons/LogoutIcon';
import type { OrderStatus } from '../types';

const getStatusStyles = (status: OrderStatus) => {
    switch (status) {
        case 'pending':
            return { text: 'قيد الانتظار', classes: 'bg-yellow-100 text-yellow-800' };
        case 'processing':
            return { text: 'جاري التجهيز', classes: 'bg-blue-100 text-blue-800' };
        case 'completed':
            return { text: 'مكتمل', classes: 'bg-green-100 text-green-800' };
        case 'cancelled':
            return { text: 'ملغي', classes: 'bg-red-100 text-red-800' };
        default:
            return { text: status, classes: 'bg-gray-100 text-gray-800' };
    }
};

export const ProfilePage: React.FC = () => {
  const { user, logout, orders } = useContext(AppContext);

  if (!user) return null;

  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(JSON.stringify({name: user.name, phone: user.phone}))}`;
  const hasCoupon = localStorage.getItem(`hasCoupon_${user.phone}`) === 'true';

  const myOrders = orders.filter(o => o.customerPhone === user.phone).sort((a, b) => b.id.localeCompare(a.id));

  return (
    <div className="p-4 animate-fade-in pb-20">
      <div className="bg-white/60 rounded-lg shadow-sm p-6 text-center">
        <h1 className="text-3xl font-bold text-gray-800">{user.name}</h1>
        <p className="text-lg text-gray-500 mt-2">{user.phone}</p>
        <div className="mt-6 flex justify-center">
          <img src={qrCodeUrl} alt="QR Code" className="w-36 h-36 rounded-lg shadow-md" />
        </div>
        <p className="text-xs text-gray-400 mt-2">رمز QR الخاص بحسابك</p>
      </div>

      {hasCoupon && (
        <div className="mt-8 bg-[#af654f]/10 rounded-lg p-6 text-center border-2 border-dashed border-[#af654f]/50">
          <h2 className="text-xl font-semibold text-[#af654f]">لديك كوبون! 🎉</h2>
          <p className="text-4xl font-bold text-gray-800 my-2">100 درهم</p>
          <p className="text-sm text-gray-600">يمكن استخدامه في المحل أو للتوصيل</p>
        </div>
      )}

      <div className="mt-8">
        <h2 className="text-xl font-bold text-gray-800 text-right mb-4">طلباتي</h2>
        {myOrders.length > 0 ? (
          <div className="space-y-4">
            {myOrders.map(order => (
              <div key={order.id} className="bg-white/60 p-4 rounded-lg shadow-sm text-right">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-bold text-gray-800">طلب رقم: {order.id}</p>
                    <p className="text-sm text-gray-500">{order.date}</p>
                  </div>
                  <span className={`text-sm font-semibold px-2.5 py-1 rounded-full ${getStatusStyles(order.status).classes}`}>
                    {getStatusStyles(order.status).text}
                  </span>
                </div>
                <div className="mt-3 pt-3 border-t">
                  <p className="text-gray-700">
                    <span className="font-semibold">المبلغ الإجمالي:</span> {order.total.toFixed(2)} درهم
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white/60 p-4 rounded-lg shadow-sm text-center text-gray-500">
            <p>لا توجد طلبات سابقة.</p>
          </div>
        )}
      </div>

      <div className="mt-8">
        <button 
          onClick={logout} 
          className="w-full flex items-center justify-center gap-2 bg-red-500/10 text-red-600 py-3 rounded-lg font-semibold hover:bg-red-500/20 transition-colors"
        >
          <LogoutIcon className="w-5 h-5"/>
          تسجيل الخروج
        </button>
      </div>

    </div>
  );
};
