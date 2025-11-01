import React, { useState, useMemo, useRef, useContext } from 'react';
import { PlusIcon } from '../../components/icons/PlusIcon';
import { TrashIcon } from '../../components/icons/TrashIcon';
// Fix: Import InvoiceData from types.ts where it is defined.
import { InvoiceTemplate } from '../../components/admin/InvoiceTemplate';
import { AppContext } from '../../contexts/AppContext';
import type { InvoiceData } from '../../types';

// Declare global variables from CDN scripts for TypeScript
declare const jspdf: any;
declare const html2canvas: any;

interface InvoiceItem {
    name: string;
    price: string;
    quantity: string;
}

export const InvoicingPage: React.FC = () => {
    const { addInvoice } = useContext(AppContext);
    const [customerName, setCustomerName] = useState('');
    const [customerPhone, setCustomerPhone] = useState('');
    const [customerAddress, setCustomerAddress] = useState('');
    const [items, setItems] = useState<InvoiceItem[]>([{ name: '', price: '', quantity: '1' }]);
    const [isGenerating, setIsGenerating] = useState(false);
    const [isSending, setIsSending] = useState(false);
    const invoiceRef = useRef<HTMLDivElement>(null);

    const handleItemChange = (index: number, field: keyof InvoiceItem, value: string) => {
        const newItems = [...items];
        newItems[index][field] = value;
        setItems(newItems);
    };

    const addItem = () => {
        setItems([...items, { name: '', price: '', quantity: '1' }]);
    };

    const removeItem = (index: number) => {
        const newItems = items.filter((_, i) => i !== index);
        setItems(newItems);
    };
    
    const total = useMemo(() => {
        return items.reduce((sum, item) => {
            const price = parseFloat(item.price) || 0;
            const quantity = parseInt(item.quantity, 10) || 0;
            return sum + price * quantity;
        }, 0);
    }, [items]);

    const isFormValid = useMemo(() => {
        return customerName.trim() && customerPhone.trim() && items.every(item => item.name.trim() && parseFloat(item.price) > 0 && parseInt(item.quantity, 10) > 0);
    }, [customerName, customerPhone, items]);

    const invoiceData: InvoiceData = useMemo(() => ({
        customer: { name: customerName, phone: customerPhone, address: customerAddress },
        items: items.map(item => ({...item, price: parseFloat(item.price) || 0, quantity: parseInt(item.quantity, 10) || 0})),
        total,
        invoiceNumber: `INV-${Date.now()}`,
        date: new Date().toLocaleDateString('ar-AE'),
    }), [customerName, customerPhone, customerAddress, items, total]);
    
    const generateAndSavePdf = async () => {
        if (!invoiceRef.current) {
            throw new Error("Invoice template element not found.");
        }
        const canvas = await html2canvas(invoiceRef.current, { scale: 2, useCORS: true });
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jspdf.jsPDF({
            orientation: 'portrait',
            unit: 'mm',
            format: 'a4'
        });
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save(`invoice-${customerName.replace(/\s/g, '_')}-${Date.now()}.pdf`);
    };
    
    const handleGeneratePdf = async () => {
        if (!isFormValid) return;
        setIsGenerating(true);
        try {
            addInvoice(invoiceData);
            await generateAndSavePdf();
        } catch (error) {
            console.error("Error generating PDF:", error);
            alert("حدث خطأ أثناء إنشاء ملف PDF.");
        } finally {
            setIsGenerating(false);
        }
    };
    
    const handleSendWhatsApp = async () => {
        if (!isFormValid) return;
        setIsSending(true);
        try {
            addInvoice(invoiceData);
            await generateAndSavePdf();
            
            alert('تم تنزيل الفاتورة بنجاح. يرجى إرفاقها يدويًا في محادثة الواتساب لإرسالها.');

            const message = `
*فاتورة من ثوب ليلة الحنة*

مرحباً ${customerName},
شكراً لتعاملك معنا.

*ملخص الفاتورة:*
${items.map(item => `- ${item.name} (الكمية: ${item.quantity})`).join('\n')}

*المبلغ الإجمالي: ${total.toFixed(2)} درهم*

سيتم إرسال الفاتورة التفصيلية.
            `.trim();
            
            const phone = customerPhone.startsWith('+') ? customerPhone.substring(1) : customerPhone.replace(/\s/g, '');
            const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
            window.open(url, '_blank', 'noopener,noreferrer');
        } catch (error) {
            console.error("Error during WhatsApp send process:", error);
            alert("حدث خطأ أثناء معالجة طلب الإرسال عبر واتساب.");
        } finally {
            setIsSending(false);
        }
    };

    return (
        <div className="p-4 animate-fade-in pb-20">
            {/* This element is hidden but used for generating the PDF */}
            <div style={{ position: 'absolute', left: '-9999px', width: '210mm', minHeight: '297mm', fontFamily: "'Noto Naskh Arabic', serif" }}>
                <InvoiceTemplate ref={invoiceRef} data={invoiceData} />
            </div>

            <h1 className="text-2xl font-bold text-gray-800 mb-6 text-right">إنشاء فاتورة جديدة</h1>
            <div className="space-y-6">
                {/* Customer Details */}
                <section className="bg-white/60 p-4 rounded-lg shadow-sm">
                    <h2 className="text-lg font-semibold text-gray-700 mb-3 text-right">بيانات العميل</h2>
                    <div className="space-y-3">
                         <input type="text" placeholder="اسم العميل" value={customerName} onChange={e => setCustomerName(e.target.value)} className="w-full p-2 border rounded" />
                         <input type="tel" placeholder="رقم هاتف العميل (مع مفتاح الدولة)" value={customerPhone} onChange={e => setCustomerPhone(e.target.value)} className="w-full p-2 border rounded" />
                         <input type="text" placeholder="عنوان العميل" value={customerAddress} onChange={e => setCustomerAddress(e.target.value)} className="w-full p-2 border rounded" />
                    </div>
                </section>
                
                {/* Invoice Items */}
                <section className="bg-white/60 p-4 rounded-lg shadow-sm">
                    <h2 className="text-lg font-semibold text-gray-700 mb-3 text-right">الأصناف</h2>
                    <div className="space-y-3">
                        {items.map((item, index) => (
                            <div key={index} className="grid grid-cols-12 gap-2 items-center">
                                <input type="text" placeholder="اسم الصنف" value={item.name} onChange={e => handleItemChange(index, 'name', e.target.value)} className="col-span-5 p-2 border rounded" />
                                <input type="number" placeholder="السعر" value={item.price} onChange={e => handleItemChange(index, 'price', e.target.value)} className="col-span-3 p-2 border rounded" />
                                <input type="number" placeholder="العدد" value={item.quantity} onChange={e => handleItemChange(index, 'quantity', e.target.value)} className="col-span-2 p-2 border rounded" />
                                <div className="col-span-2 flex justify-end">
                                    {items.length > 1 && <button onClick={() => removeItem(index)} className="p-2 text-red-500 hover:bg-red-500/10 rounded-full"><TrashIcon className="w-5 h-5"/></button>}
                                </div>
                            </div>
                        ))}
                    </div>
                    <button onClick={addItem} className="mt-4 flex items-center gap-2 text-sm text-[#af654f] font-semibold">
                        <PlusIcon className="w-5 h-5"/>
                        إضافة صنف جديد
                    </button>
                </section>

                {/* Total */}
                <section className="bg-white/60 p-4 rounded-lg shadow-sm text-right">
                    <div className="flex justify-between items-center">
                        <span className="text-2xl font-bold text-gray-800">{total.toFixed(2)} درهم</span>
                        <span className="text-lg font-semibold text-gray-700">المجموع الإجمالي</span>
                    </div>
                </section>
                
                {/* Actions */}
                <section className="flex flex-col sm:flex-row gap-4">
                    <button onClick={handleGeneratePdf} disabled={!isFormValid || isGenerating} className="flex-1 bg-[#af654f] text-white py-3 rounded-lg font-semibold hover:bg-[#9a543f] transition-colors disabled:bg-gray-400">
                        {isGenerating ? 'جاري الإنشاء...' : 'إنشاء فاتورة PDF'}
                    </button>
                     <button onClick={handleSendWhatsApp} disabled={!isFormValid || isSending} className="flex-1 bg-[#25D366] text-white py-3 rounded-lg font-semibold hover:bg-[#1DAA54] transition-colors disabled:bg-gray-400">
                        {isSending ? 'جاري التحضير...' : 'إرسال عبر واتساب'}
                    </button>
                </section>
            </div>
        </div>
    );
};