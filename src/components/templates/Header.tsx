'use client';

import { useSession } from 'next-auth/react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import ThemeToggle from '../ThemeToggle'
import { useSidebar } from '@/contexts/SidebarContext'
import { useNotification } from '@/contexts/NotificationContext'
import Notification from '../templates/Notification'
import {
    faBell,
    faBars,
    faChevronLeft,
    faChevronRight
} from '@fortawesome/free-solid-svg-icons'

export default function Header() {
    const { data: session } = useSession();
    const { toggleSidebar, isMobile, isTablet, isDesktop, isSidebarOpen, isMinimized } = useSidebar();
    const { toggleNotification, unreadCount } = useNotification();

    // Handle case where there's no session
    if (!session) {
        return (
            <header className="bg-white py-4 px-6 flex items-center justify-between dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center space-x-4">
                    {/* Hamburger Menu Button for Mobile and Tablet */}
                    {(isMobile || isTablet) && (
                        <button
                            onClick={toggleSidebar}
                            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
                            aria-label="Toggle sidebar"
                        >
                            <FontAwesomeIcon icon={faBars} className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                        </button>
                    )}
                    
                    {/* Sidebar Toggle for Desktop */}
                    {isDesktop && (
                        <button
                            onClick={toggleSidebar}
                            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
                            aria-label={isSidebarOpen ? (isMinimized ? 'Expand sidebar' : 'Minimize sidebar') : 'Open sidebar'}
                        >
                            {isSidebarOpen ? (
                                isMinimized ? (
                                    <FontAwesomeIcon icon={faChevronRight} className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                                ) : (
                                    <FontAwesomeIcon icon={faChevronLeft} className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                                )
                            ) : (
                                <FontAwesomeIcon icon={faBars} className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                            )}
                        </button>
                    )}
                    
                    <div className="hidden md:block">
                        <h1 className="text-xl font-semibold text-gray-800 dark:text-white">Dashboard</h1>
                    </div>
                </div>
                <div className="flex items-center space-x-4">
                    <ThemeToggle />
                    <button 
                        onClick={toggleNotification}
                        className="p-2 hover:bg-gray-100 rounded-full transition-all duration-200 relative dark:hover:bg-gray-700"
                        aria-label="Toggle notifications"
                    >
                        <FontAwesomeIcon icon={faBell} className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                        {unreadCount > 0 && (
                            <>
                                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center px-1">
                                    {unreadCount > 9 ? '9+' : unreadCount}
                                </span>
                            </>
                        )}
                    </button>
                </div>
            </header>
        );
    }

    return (
        <>
        <header className="bg-white py-4 px-6 flex items-center justify-between dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-4">
                {/* Hamburger Menu Button for Mobile and Tablet */}
                {(isMobile || isTablet) && (
                    <button
                        onClick={toggleSidebar}
                        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
                        aria-label="Toggle sidebar"
                    >
                        <FontAwesomeIcon icon={faBars} className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                    </button>
                )}
                
                {/* Sidebar Toggle for Desktop */}
                {isDesktop && (
                    <button
                        onClick={toggleSidebar}
                        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
                        aria-label={isSidebarOpen ? (isMinimized ? 'Expand sidebar' : 'Minimize sidebar') : 'Open sidebar'}
                    >
                        {isSidebarOpen ? (
                            isMinimized ? (
                                <FontAwesomeIcon icon={faChevronRight} className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                            ) : (
                                <FontAwesomeIcon icon={faChevronLeft} className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                            )
                        ) : (
                            <FontAwesomeIcon icon={faBars} className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                        )}
                    </button>
                )}
                
                <div className="hidden md:block">
                    <h1 className="text-xl font-semibold text-gray-800 dark:text-white">Dashboard</h1>
                </div>
            </div>
            
            <div className="flex items-center space-x-4">
                <ThemeToggle />
                <button 
                    onClick={toggleNotification}
                    className="p-2 hover:bg-gray-100 rounded-full transition-all duration-200 relative dark:hover:bg-gray-700"
                    aria-label="Toggle notifications"
                >
                    <FontAwesomeIcon icon={faBell} className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                    {unreadCount > 0 && (
                        <>
                            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                            <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center px-1">
                                {unreadCount > 9 ? '9+' : unreadCount}
                            </span>
                        </>
                    )}
                </button>
                <div className="flex items-center">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center text-white font-bold text-sm">
                        {session.user?.email?.[0]?.toUpperCase() || 'U'}
                    </div>
                    <div className="hidden md:block ml-3">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{session.user?.email?.split('@')[0] || 'User'}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Administrator</p>
                    </div>
                </div>
            </div>
        </header>
        <Notification />
        </>
    );
}