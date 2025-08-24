'use client';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { signOut } from 'next-auth/react'
import { useRouter, usePathname } from 'next/navigation'
import { useSidebar } from '@/contexts/SidebarContext'
import {
  faChartLine,
  faChartBar,
  faMoneyBill,
  faBox,
  faUsers,
  faShoppingCart,
  faCog,
  faSignOutAlt,
  faTimes,
  faStore
} from '@fortawesome/free-solid-svg-icons'

export default function Sidebar() {
  const { isSidebarOpen, isMinimized, closeSidebar, isMobile, isTablet, isDesktop } = useSidebar();
  const router = useRouter();
  const pathname = usePathname();
  
  const handleLogout = () => {
     signOut({ 
       callbackUrl: '/login',
       redirect: true
     });
   };

  const handleMenuItemClick = (path: string) => {
    // Navigate to the specified path
    router.push(path);
    
    // Close sidebar on mobile and tablet when menu item is clicked
    if (isMobile || isTablet) {
      closeSidebar();
    }
  };

  const menuItems = [
    { name: 'Overview', icon: faChartLine, path: '/dashboard' },
    { name: 'Analytics', icon: faChartBar, path: '/analytics' },
    { name: 'Finance', icon: faMoneyBill, path: '/finance' },
    { name: 'Store', icon: faStore, path: '/store' },
    { name: 'Products', icon: faBox, path: '/products' },
    { name: 'Customers', icon: faUsers, path: '/customers' },
    { name: 'Orders', icon: faShoppingCart, path: '/orders' },
    { name: 'Settings', icon: faCog, path: '/settings' },
  ];

  return (
    <>
      {/* Overlay for mobile and tablet */}
      {(isMobile || isTablet) && isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/40 z-40" 
          onClick={closeSidebar}
        />
      )}
      
      {/* Sidebar */}
      <nav className={`
        ${isDesktop ? 'static' : 'fixed'} top-0 left-0 z-50
        ${isDesktop && isMinimized ? 'w-16' : 'w-64'} h-screen bg-white shadow-xl p-4 flex flex-col 
        dark:bg-gray-800 dark:shadow-gray-900 
        border-r border-gray-200 dark:border-gray-700
        transform transition-transform duration-300 ease-in-out
        ${
          isSidebarOpen 
            ? 'translate-x-0' 
            : isDesktop 
              ? '-translate-x-full' 
              : '-translate-x-full'
        }
      `}>
        <div className={`${isDesktop && isMinimized ? 'mb-4' : 'mb-8'}`}>
          <div className="flex items-center justify-between">
            {(!isDesktop || !isMinimized) && (
              <div>
                <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
                  Bii POS
                </h1>
                <p className="text-xs text-gray-500 mt-1 dark:text-gray-400">Point of Sales System</p>
              </div>
            )}
            
            {/* Minimized logo for desktop */}
            {isDesktop && isMinimized && (
              <div className="w-full flex justify-center">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">B</span>
                </div>
              </div>
            )}
            
            {/* Close button for mobile and tablet */}
            {(isMobile || isTablet) && (
              <button
                onClick={closeSidebar}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
                aria-label="Close sidebar"
              >
                <FontAwesomeIcon icon={faTimes} className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              </button>
            )}
          </div>
        </div>
        
        <ul className="space-y-2 flex-grow">
          {menuItems.map((item, index) => {
            const isActive = pathname === item.path;
            return (
              <li key={index}>
                <button 
                  onClick={() => handleMenuItemClick(item.path)}
                  className={`cursor-pointer flex items-center ${isDesktop && isMinimized ? 'justify-center p-3' : 'p-3'} rounded-xl transition-all duration-200 w-full text-left ${
                    isActive 
                      ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-md' 
                      : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
                  } group relative`}
                  title={isDesktop && isMinimized ? item.name : ''}
                >
                  <FontAwesomeIcon icon={item.icon} className={`w-5 h-5 ${isDesktop && isMinimized ? '' : 'mr-3'}`} />
                  {(!isDesktop || !isMinimized) && (
                    <span className="font-semibold">{item.name}</span>
                  )}
                  
                  {/* Tooltip for minimized state */}
                  {isDesktop && isMinimized && (
                    <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
                      {item.name}
                    </div>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
        
        <div className="mt-auto pt-4 border-t border-gray-200 dark:border-gray-700">
          <button 
            onClick={() => {
              handleLogout();
              if (isMobile || isTablet) closeSidebar();
            }} 
            className={`flex items-center ${isDesktop && isMinimized ? 'justify-center p-3' : 'p-3'} text-gray-700 hover:bg-gray-100 rounded-xl transition-all duration-200 dark:text-gray-300 dark:hover:bg-gray-700 w-full text-left group relative cursor-pointer`}
            title={isDesktop && isMinimized ? 'Logout' : ''}
          >
            <FontAwesomeIcon icon={faSignOutAlt} className={`w-5 h-5 ${isDesktop && isMinimized ? '' : 'mr-3'}`} />
            {(!isDesktop || !isMinimized) && (
              <span className="font-medium">Logout</span>
            )}
            
            {/* Tooltip for minimized state */}
            {isDesktop && isMinimized && (
              <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50 cursor-pointer">
                Logout
              </div>
            )}
          </button>
        </div>
      </nav>
    </>
  );
}
