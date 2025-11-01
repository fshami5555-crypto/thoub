import React from 'react';
import { LocationIcon } from '../icons/LocationIcon';
import { PhoneIcon } from '../icons/PhoneIcon';
import type { InvoiceData } from '../../types';

interface InvoiceTemplateProps {
    data: InvoiceData;
}

export const InvoiceTemplate = React.forwardRef<HTMLDivElement, InvoiceTemplateProps>(({ data }, ref) => {
    const { customer, items, total, invoiceNumber, date } = data;
    const shopInfo = {
        name: "ثوب ليلة الحنة للمطرزات الشرقية",
        phone: "+971 50 610 1557",
        location: "ابو ظبي - الخـــــــــــــــالدية - الحصن - خلف برج نايل و بن حرمل",
        logo: "https://i.ibb.co/2YSmVW3g/image.png"
    };

    return (
        <div ref={ref} className="bg-white p-8" style={{ direction: 'rtl' }}>
            <header className="flex justify-between items-center pb-6 border-b-2 border-gray-200">
                <div className="text-right">
                    <h1 className="text-3xl font-bold text-gray-800">{shopInfo.name}</h1>
                    <div className="text-sm text-gray-600 mt-2 space-y-1">
                        <p className="flex items-center justify-end gap-2">
                            <span>{shopInfo.phone}</span>
                            <PhoneIcon className="w-4 h-4" />
                        </p>
                         <p className="flex items-center justify-end gap-2">
                            <span>{shopInfo.location}</span>
                             <LocationIcon className="w-4 h-4" />
                        </p>
                    </div>
                </div>
                <img src={shopInfo.logo} alt="Logo" className="w-24 h-24" crossOrigin="anonymous" />
            </header>

            <section className="flex justify-between items-start mt-8">
                <div className="text-right">
                    <h2 className="text-lg font-semibold text-gray-700">فاتورة إلى:</h2>
                    <p className="font-bold text-gray-800">{customer.name}</p>
                    <p className="text-gray-600">{customer.phone}</p>
                    <p className="text-gray-600">{customer.address}</p>
                </div>
                <div className="text-left">
                    <h2 className="text-lg font-semibold text-gray-700">رقم الفاتورة:</h2>
                    <p className="text-gray-800">{invoiceNumber}</p>
                    <h2 className="text-lg font-semibold text-gray-700 mt-2">التاريخ:</h2>
                    <p className="text-gray-800">{date}</p>
                </div>
            </section>

            <section className="mt-8">
                <table className="w-full text-right">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-3 font-semibold text-gray-600">الصنف</th>
                            <th className="p-3 font-semibold text-gray-600">الكمية</th>
                            <th className="p-3 font-semibold text-gray-600">سعر الوحدة</th>
                            <th className="p-3 font-semibold text-gray-600 text-left">المجموع</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map((item, index) => (
                            <tr key={index} className="border-b">
                                <td className="p-3">{item.name}</td>
                                <td className="p-3">{item.quantity}</td>
                                <td className="p-3">{item.price.toFixed(2)}</td>
                                <td className="p-3 text-left">{(item.price * item.quantity).toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>

            <section className="mt-8 flex justify-end">
                <div className="w-1/2">
                    <div className="flex justify-between items-center bg-gray-200 p-4 rounded-lg">
                        <span className="text-2xl font-bold text-gray-800">{total.toFixed(2)} درهم</span>
                        <span className="text-lg font-semibold text-gray-700">المجموع الإجمالي:</span>
                    </div>
                </div>
            </section>

            <footer className="mt-16 text-center text-sm text-gray-500 border-t pt-4">
                <p>شكراً لتعاملكم معنا!</p>
            </footer>
        </div>
    );
});
