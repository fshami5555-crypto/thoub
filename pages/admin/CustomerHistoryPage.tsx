import React, { useState, useContext, useMemo } from 'react';
import { AppContext } from '../../contexts/AppContext';
import type { User, Order, OrderStatus, OrderItem } from '../../types';
import { PlusIcon } from '../../components/icons/PlusIcon';
import { TrashIcon } from '../../components/icons/TrashIcon';

const statusTranslations: Record<OrderStatus, string> = {
    pending: 'قيد الانتظار',
    processing: 'جاري التجهيز',
    completed: 'مكتمل',
    cancelled: 'ملغي',
};

const getStatusStyles = (status: OrderStatus) => {
    switch (status) {
        case 'pending': return 'bg-yellow-100 text-yellow-800';
        case 'processing': return 'bg-blue-100 text-blue-800';
        case 'completed': return 'bg-green-100 text-green-800';
        case 'cancelled': return 'bg-red-100 text-red-800';
        default: return 'bg-gray-100 text-gray-800';
    }
};

const AddOrderForm: React.FC<{ customer: User; onDone: () => void }> = ({ customer, onDone }) => {
    const { addOrder } = useContext(AppContext);
    const [items, setItems] = useState<Omit<OrderItem, 'price'> & { price: string }>([{ name: '', quantity: 1, price: '' }]);

    const total = useMemo(() => {
        return items.reduce((sum, item) => {
            const price = parseFloat(item.price) || 0;
            return sum + price * item.quantity;
        }, 0);
    }, [items]);
    
    const handleItemChange = (index: number, field: keyof typeof items[0], value: string | number) => {
        const newItems = [...items];
        newItems[index] = { ...newItems[index], [field]: value };
        setItems(newItems);
    };

    const addItem = () => setItems([...items, { name: '', quantity: 1, price: '' }]);
    const removeItem = (index: number) => setItems(items.filter((_, i) => i !== index));

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const finalItems = items
            .filter(item => item.name.trim() && parseFloat(item.price) > 0)
            .map(item => ({...item, price: parseFloat(item.price)}));
        
        if (finalItems.length === 0) {
            alert('الرجاء إضافة صنف واحد على الأقل.');
            return;
        }

        addOrder({
            customerPhone: customer.phone,
            items: finalItems,
            total,
        });
        onDone();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <h2 className="text-xl font-bold text-gray-800">إضافة طلب جديد لـ {customer.name}</h2>
            
            <section className="bg-white/60 p-4 rounded-lg shadow-sm">
                <h3 className="text-lg font-semibold text-gray-700 mb-3">الأصناف</h3>
                <div className="space-y-3">
                    {items.map((item, index) => (
                        <div key={index} className="grid grid-cols-12 gap-2 items-center">
                            <input type="text" placeholder="اسم الصنف" value={item.name} onChange={e => handleItemChange(index, 'name', e.target.value)} className="col-span-6 p-2 border rounded" />
                            <input type="number" placeholder="السعر" value={item.price} onChange={e => handleItemChange(index, 'price', e.target.value)} className="col-span-3 p-2 border rounded" />
                            <input type="number" placeholder="الكمية" value={item.quantity} min="1" onChange={e => handleItemChange(index, 'quantity', parseInt(e.target.value, 10) || 1)} className="col-span-2 p-2 border rounded" />
                            <div className="col-span-1 flex justify-end">
                                {items.length > 1 && <button type="button" onClick={() => removeItem(index)} className="p-2 text-red-500"><TrashIcon className="w-5 h-5"/></button>}
                            </div>
                        </div>
                    ))}
                </div>
                <button type="button" onClick={addItem} className="mt-4 flex items-center gap-2 text-sm text-[#af654f] font-semibold"><PlusIcon className="w-5 h-5"/> إضافة صنف</button>
            </section>
            
            <div className="flex justify-between items-center bg-white/60 p-4 rounded-lg">
                <span className="text-2xl font-bold">{total.toFixed(2)} درهم</span>
                <span className="font-semibold">المجموع الإجمالي</span>
            </div>

            <div className="flex gap-4">
                <button type="button" onClick={onDone} className="flex-1 bg-gray-500 text-white py-2 rounded-lg">إلغاء</button>
                <button type="submit" className="flex-1 bg-[#af654f] text-white py-2 rounded-lg">حفظ الطلب</button>
            </div>
        </form>
    );
};

const CustomerDetailView: React.FC<{ customer: User; onBack: () => void }> = ({ customer, onBack }) => {
    const { orders, updateOrderStatus } = useContext(AppContext);
    const [isAddingOrder, setIsAddingOrder] = useState(false);
    
    const customerOrders = orders.filter(o => o.customerPhone === customer.phone).sort((a,b) => b.id.localeCompare(a.id));

    if (isAddingOrder) {
        return <AddOrderForm customer={customer} onDone={() => setIsAddingOrder(false)} />;
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <button onClick={onBack} className="text-sm font-semibold text-[#af654f]">العودة للسجل</button>
                <h1 className="text-2xl font-bold text-gray-800">{customer.name}</h1>
            </div>

            <div className="space-y-4">
                <div className="bg-white/60 p-4 rounded-lg">
                    <p><strong>الاسم:</strong> {customer.name}</p>
                    <p><strong>الهاتف:</strong> {customer.phone}</p>
                </div>
                
                <div className="flex justify-between items-center">
                    <button onClick={() => setIsAddingOrder(true)} className="bg-[#af654f] text-white px-4 py-2 rounded-lg flex items-center gap-2"><PlusIcon className="w-5 h-5"/> إضافة طلب</button>
                    <h2 className="text-xl font-bold">سجل الطلبات</h2>
                </div>
                
                {customerOrders.length > 0 ? customerOrders.map(order => (
                    <div key={order.id} className="bg-white/60 p-4 rounded-lg">
                        <div className="flex justify-between items-start">
                           <div>
                                <p className="font-bold">طلب رقم: {order.id}</p>
                                <p className="text-sm text-gray-500">{order.date}</p>
                                <p className="font-semibold mt-2">{order.total.toFixed(2)} درهم</p>
                           </div>
                           <select 
                             value={order.status}
                             onChange={e => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                             className={`p-1 rounded text-sm font-semibold border-none ${getStatusStyles(order.status)}`}
                           >
                            {Object.keys(statusTranslations).map(s => <option key={s} value={s}>{statusTranslations[s as OrderStatus]}</option>)}
                           </select>
                        </div>
                        <div className="mt-3 pt-3 border-t text-sm">
                            <p className="font-semibold mb-1">الأصناف:</p>
                            <ul className="list-disc pr-5 space-y-1">
                                {order.items.map((item, i) => <li key={i}>{item.name} (الكمية: {item.quantity})</li>)}
                            </ul>
                        </div>
                    </div>
                )) : <p className="text-center text-gray-500">لا توجد طلبات لهذا العميل.</p>}
            </div>
        </div>
    );
};

export const CustomerHistoryPage: React.FC = () => {
    const { allUsers } = useContext(AppContext);
    const [selectedCustomer, setSelectedCustomer] = useState<User | null>(null);

    if (selectedCustomer) {
        return (
            <div className="p-4 animate-fade-in pb-20">
                <CustomerDetailView customer={selectedCustomer} onBack={() => setSelectedCustomer(null)} />
            </div>
        );
    }
    
    return (
        <div className="p-4 animate-fade-in pb-20">
            <h1 className="text-2xl font-bold text-gray-800 mb-6 text-right">سجل العملاء</h1>
            <div className="space-y-3">
                {allUsers.length > 0 ? allUsers.map(user => (
                    <div 
                      key={user.phone} 
                      onClick={() => setSelectedCustomer(user)}
                      className="bg-white/60 p-4 rounded-lg shadow-sm text-right cursor-pointer hover:bg-white transition"
                    >
                        <p className="font-semibold">{user.name} {user.isAdmin && <span className="text-xs bg-[#af654f] text-white px-2 py-0.5 rounded-full mr-2">مدير</span>}</p>
                        <p className="text-sm text-gray-500">{user.phone}</p>
                    </div>
                )) : (
                    <p className="text-center text-gray-500">لا يوجد عملاء مسجلون بعد.</p>
                )}
            </div>
        </div>
    );
};
