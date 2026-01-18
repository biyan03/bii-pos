'use client';

import { GlobalRole } from '@/generated/prisma';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShieldAlt, faUsers, faCheckCircle } from '@fortawesome/free-solid-svg-icons';
import Header from '@/components/templates/Header';
import Sidebar from '@/components/templates/Siderbar';
import { SidebarProvider } from '@/contexts/SidebarContext';
import { NotificationProvider } from '@/contexts/NotificationContext';
import NoSSR from '@/components/NoSSR';

export default function RolesPage() {
    // Static role descriptions for now
    const roleDetails = {
        [GlobalRole.SUPERADMIN]: {
            description: 'Full system access with all privileges.',
            color: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
            icon: faShieldAlt
        },
        [GlobalRole.OWNER]: {
            description: 'Store owner access, manages store operations and staff.',
            color: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
            icon: faShieldAlt
        },
        [GlobalRole.SUPPORT]: {
            description: 'Support staff access for troubleshooting and assistance.',
            color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
            icon: faShieldAlt
        },
        [GlobalRole.CASHIER]: {
            description: 'Standard access for processing sales and transactions.',
            color: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
            icon: faUsers
        }
    };

    return (
        <SidebarProvider>
            <NotificationProvider>
                <div className="h-screen bg-white dark:bg-gray-900 flex overflow-hidden">
                    <Sidebar />
                    <main className="flex-1 flex flex-col overflow-hidden min-w-0">
                        <NoSSR fallback={
                            <header className="bg-white py-4 px-6 flex items-center justify-between dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                                <div className="h-8"></div>
                            </header>
                        }>
                            <Header />
                        </NoSSR>
                        <div className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-thin smooth-scroll">
                            <div className="p-6">
                                <div className="mb-6">
                                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Role Management</h1>
                                    <p className="text-gray-600 dark:text-gray-400">Overview of system roles and permissions</p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {Object.values(GlobalRole).map((role) => (
                                        <div key={role} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 transition-all hover:shadow-md">
                                            <div className="flex items-start justify-between mb-4">
                                                <div className={`p-3 rounded-lg ${roleDetails[role]?.color || 'bg-gray-100 text-gray-800'}`}>
                                                    <FontAwesomeIcon icon={roleDetails[role]?.icon || faShieldAlt} className="w-6 h-6" />
                                                </div>
                                                <span className="px-2 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full">
                                                    System Role
                                                </span>
                                            </div>

                                            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{role}</h3>
                                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                                                {roleDetails[role]?.description || 'No description available.'}
                                            </p>

                                            <div className="border-t border-gray-100 dark:border-gray-700 pt-4 mt-4">
                                                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                                                    <FontAwesomeIcon icon={faCheckCircle} className="w-4 h-4 mr-2 text-green-500" />
                                                    <span>Active</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </main>
                </div>
            </NotificationProvider>
        </SidebarProvider>
    );
}
