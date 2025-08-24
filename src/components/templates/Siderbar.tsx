'use client';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { signOut, useSession } from 'next-auth/react'
import { useRouter, usePathname } from 'next/navigation'
import { useState, useMemo } from 'react'
import { useSidebar } from '@/contexts/SidebarContext'
import { getHierarchicalMenuItemsForRole, getRoleDisplayName, getRoleColor, HierarchicalMenuItem } from '@/utils/roleBasedMenu'
import {
  faSignOutAlt,
  faTimes,
  faUserCircle,
  faShieldAlt,
  faChevronDown,
  faChevronRight
} from '@fortawesome/free-solid-svg-icons'

export default function Sidebar() {
  const { isSidebarOpen, isMinimized, closeSidebar, isMobile, isTablet, isDesktop } = useSidebar();
  const { data: session } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  
  // State for tracking which menu items are expanded
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  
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

  const toggleExpanded = (itemId: string) => {
    setExpandedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(itemId)) {
        newSet.delete(itemId);
      } else {
        newSet.add(itemId);
      }
      return newSet;
    });
  };

  // Get hierarchical menu items based on user role
  const userRole = session?.user?.role || 'CASHIER';
  const hierarchicalMenuItems = useMemo(() => {
    return getHierarchicalMenuItemsForRole(userRole);
  }, [userRole]);

  // Check if current path matches any item path for active state
  const isActiveItem = (item: HierarchicalMenuItem): boolean => {
    if (item.path === pathname) return true;
    if (item.children) {
      return item.children.some(child => isActiveItem(child));
    }
    return false;
  };

  // Recursive component for rendering menu items
  const renderMenuItem = (item: HierarchicalMenuItem, depth: number = 0) => {
    const isExpanded = expandedItems.has(item.id);
    const isActive = isActiveItem(item);
    const hasChildren = item.children && item.children.length > 0;
    const paddingLeft = depth === 0 ? '' : depth === 1 ? 'pl-4' : 'pl-8';
    
    return (
      <li key={item.id} className="relative">
        {/* Parent/Item Button */}
        <div
          className={`flex items-center ${isDesktop && isMinimized ? 'justify-center p-2' : `p-2 ${paddingLeft}`} rounded-lg transition-all duration-200 cursor-pointer ${
            isActive 
              ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-md' 
              : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
          } group relative`}
          onClick={() => {
            if (hasChildren && !isMinimized) {
              toggleExpanded(item.id);
            } else if (item.path) {
              handleMenuItemClick(item.path);
            }
          }}
          title={isDesktop && isMinimized ? `${item.name} - ${item.description}` : ''}
        >
          {/* Icon */}
          <FontAwesomeIcon 
            icon={item.icon} 
            className={`w-4 h-4 ${isDesktop && isMinimized ? '' : 'mr-3'} flex-shrink-0`} 
          />
          
          {/* Text content (hidden in minimized mode) */}
          {(!isDesktop || !isMinimized) && (
            <>
              <div className="flex-1 min-w-0">
                <span className={`font-medium text-sm ${depth > 0 ? 'text-xs' : ''}`}>
                  {item.name}
                </span>
              </div>
              
              {/* Expand/Collapse icon for parent items */}
              {hasChildren && (
                <FontAwesomeIcon 
                  icon={isExpanded ? faChevronDown : faChevronRight} 
                  className="w-3 h-3 ml-2 transition-transform duration-200" 
                />
              )}
              
              {/* Direct navigation for items with paths */}
              {item.path && hasChildren && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleMenuItemClick(item.path!);
                  }}
                  className="ml-2 px-2 py-1 text-xs bg-blue-100 hover:bg-blue-200 dark:bg-blue-900 dark:hover:bg-blue-800 rounded transition-colors duration-200"
                >
                  View
                </button>
              )}
            </>
          )}
          
          {/* Tooltip for minimized state */}
          {isDesktop && isMinimized && (
            <div className="absolute left-full ml-2 px-3 py-2 bg-gray-900 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50 max-w-xs">
              <div className="font-semibold">{item.name}</div>
              {hasChildren && (
                <div className="text-xs opacity-60 mt-1">
                  {item.children!.length} sub-items
                </div>
              )}
            </div>
          )}
        </div>
        
        {/* Children (collapsible) */}
        {hasChildren && (!isDesktop || !isMinimized) && (
          <div className={`transition-all duration-300 ease-in-out overflow-hidden ${
            isExpanded ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
          }`}>
            <ul className="mt-1 space-y-1">
              {item.children!.map(child => renderMenuItem(child, depth + 1))}
            </ul>
          </div>
        )}
      </li>
    );
  };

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
        <div className={`${isDesktop && isMinimized ? 'mb-4' : 'mb-6'} flex-shrink-0`}>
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
        
        {/* Scrollable Menu Container */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-thin smooth-scroll min-h-0">
          <ul className="space-y-1 py-2">
            {hierarchicalMenuItems.map(item => renderMenuItem(item))}
          </ul>
        </div>
        
        {/* Fixed Logout Section */}
        <div className="flex-shrink-0 pt-4 border-t border-gray-200 dark:border-gray-700">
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
