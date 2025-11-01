import React, { useContext } from 'react';
import { AppContext } from '../../contexts/AppContext';

export const UserManagementPage: React.FC = () => {
    const { allUsers } = useContext(AppContext);

    return (
        <div className="p-4 animate-fade-in pb-20">
            <h1 className="text-2xl font-bold text-gray-800 mb-6 text-right">إدارة المستخدمين</h1>
            <div className="space-y-3">
                {allUsers.length > 0 ? allUsers.map(user => (
                    <div key={user.phone} className="bg-white/60 p-3 rounded-lg shadow-sm text-right">
                        <p className="font-semibold">{user.name} {user.isAdmin && <span className="text-xs bg-[#af654f] text-white px-2 py-0.5 rounded-full mr-2">مدير</span>}</p>
                        <p className="text-sm text-gray-500">{user.phone}</p>
                    </div>
                )) : (
                    <p className="text-center text-gray-500">لا يوجد مستخدمون مسجلون بعد.</p>
                )}
            </div>
        </div>
    );
};