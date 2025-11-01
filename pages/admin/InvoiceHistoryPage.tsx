import React, { useState, useContext, useRef } from 'react';
import { AppContext } from '../../contexts/AppContext';
// Fix: Import InvoiceData from types.ts where it is defined.
import { InvoiceTemplate } from '../../components/admin/InvoiceTemplate';
import type { InvoiceData } from '../../types';
import { ArrowRightIcon } from '../../components/icons/ArrowRightIcon';
import { HistoryIcon } from '../../components/icons/HistoryIcon';

// Declare global variables for CDN
declare const jspdf: any;
declare const html2canvas: any;

export const InvoiceHistoryPage: React.FC = () => {
    const { invoices } = useContext(AppContext);
    const [selectedInvoice, setSelectedInvoice] = useState<InvoiceData | null>(null);
    const invoiceDetailRef = useRef<HTMLDivElement>(null);
    const [isDownloading, setIsDownloading] = useState(false);

    const handleDownloadPdf = async () => {
        if (!selectedInvoice || !invoiceDetailRef.current) return;
        setIsDownloading(true);
        try {
            const canvas = await html2canvas(invoiceDetailRef.current, { scale: 2, useCORS: true });
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jspdf.jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4'
            });
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            pdf.save(`invoice-${selectedInvoice.customer.name.replace(/\s/g, '_')}-${selectedInvoice.invoiceNumber}.pdf`);
        } catch (error) {
            console.error("Error re-generating PDF:", error);
            alert("حدث خطأ أثناء إنشاء ملف PDF.");
        } finally {
            setIsDownloading(false);
        }
    };


    if (selectedInvoice) {
        return (
            <div className="p-4 animate-fade-in pb-20">
                <div className="flex justify-between items-center mb-4">
                    <button 
                        onClick={handleDownloadPdf}
                        disabled={isDownloading}
                        className="bg-[#af654f] text-white px-4 py-2 rounded-lg font-semibold hover:bg-[#9a543f] transition-colors disabled:bg-gray-400"
                    >
                        {isDownloading ? 'جاري التحميل...' : 'تحميل PDF'}
                    </button>
                    <div className="flex items-center gap-2">
                         <h1 className="text-xl font-bold text-gray-800">تفاصيل الفاتورة</h1>
                         <button onClick={() => setSelectedInvoice(null)} className="p-2 hover:bg-gray-200/50 rounded-full">
                            <ArrowRightIcon className="w-6 h-6 text-gray-700"/>
                        </button>
                    </div>
                </div>
                {/* This div is for display and PDF generation */}
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                    <InvoiceTemplate ref={invoiceDetailRef} data={selectedInvoice} />
                </div>
            </div>
        )
    }

    return (
        <div className="p-4 animate-fade-in pb-20">
            <h1 className="text-2xl font-bold text-gray-800 mb-6 text-right">سجل الفواتير</h1>
            {invoices.length > 0 ? (
                <div className="space-y-3">
                    {invoices.map(invoice => (
                        <div 
                            key={invoice.invoiceNumber}
                            onClick={() => setSelectedInvoice(invoice)} 
                            className="bg-white/60 p-4 rounded-lg shadow-sm text-right cursor-pointer hover:bg-white transition"
                        >
                            <div className="flex justify-between items-center">
                                <div>
                                    <p className="font-semibold text-gray-800">{invoice.customer.name}</p>
                                    <p className="text-sm text-gray-500">{invoice.invoiceNumber}</p>
                                </div>
                                <div className="text-left">
                                     <p className="font-bold text-lg text-[#af654f]">{invoice.total.toFixed(2)} درهم</p>
                                     <p className="text-xs text-gray-500">{invoice.date}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center text-gray-500 mt-20 flex flex-col items-center gap-4">
                    <HistoryIcon className="w-16 h-16 text-gray-300" />
                    <p className="text-lg">لا توجد فواتير محفوظة</p>
                    <p>قم بإنشاء فاتورة جديدة من "نظام الفواتير" لحفظها هنا.</p>
                </div>
            )}
        </div>
    );
};