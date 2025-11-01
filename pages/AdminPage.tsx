import React from 'react';
import type { AdminSubPage } from '../../App';
import { InvoiceIcon } from '../components/icons/InvoiceIcon';
import { HistoryIcon } from '../components/icons/HistoryIcon';
import { TagsIcon } from '../components/icons/TagsIcon';
import { UsersIcon } from '../components/icons/UsersIcon';


interface AdminPageProps {
    onNavigate: (page: AdminSubPage) => void;
}

const AdminButton: React.FC<{onClick: () => void, icon?: React.ReactNode, children: React.ReactNode}> = ({ onClick, icon, children }) => (
    <button
        onClick={onClick}
        className="w-full text-right bg-white/60 p-4 rounded-lg shadow-sm hover:bg-white transition flex items-center gap-4"
    >
        {icon && <div className="flex-shrink-0 w-5 h-5 text-[#af654f]">{icon}</div>}
        <span>{children}</span>
    </button>
);


export const AdminPage: React.FC<AdminPageProps> = ({ onNavigate }) => {
  return (
    <div className="p-4 animate-fade-in pb-20">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-right">لوحة التحكم</h1>
        <div className="space-y-4">
            <AdminButton onClick={() => onNavigate('product')}>
                إدارة المنتجات
            </AdminButton>
             <AdminButton onClick={() => onNavigate('category')} icon={<TagsIcon />}>
                إدارة الأصناف
            </AdminButton>
            <AdminButton onClick={() => onNavigate('banner')}>
                إدارة البنرات
            </AdminButton>
            <AdminButton onClick={() => onNavigate('user')}>
                إدارة المستخدمين
            </AdminButton>
            <AdminButton onClick={() => onNavigate('customerHistory')} icon={<UsersIcon />}>
                سجل العملاء
            </AdminButton>
            <AdminButton onClick={() => onNavigate('background')}>
                إدارة الخلفيات
            </AdminButton>
             <AdminButton onClick={() => onNavigate('invoicing')} icon={<InvoiceIcon />}>
                نظام الفواتير
            </AdminButton>
            <AdminButton onClick={() => onNavigate('invoiceHistory')} icon={<HistoryIcon />}>
                سجل الفواتير
            </AdminButton>
        </div>
    </div>
  );
};
