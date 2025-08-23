'use client';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { signOut } from 'next-auth/react'
import {
  faChartLine,
  faChartBar,
  faMoneyBill,
  faBox,
  faUsers,
  faShoppingCart,
  faCog,
  faSignOutAlt
} from '@fortawesome/free-solid-svg-icons'

export default function Sidebar() {
 const handleLogout = () => {
     signOut({ 
       callbackUrl: '/login',
       redirect: true
     });
   };

  const menuItems = [
    { name: 'Overview', icon: faChartLine },
    { name: 'Analytics', icon: faChartBar },
    { name: 'Finance', icon: faMoneyBill },
    { name: 'Products', icon: faBox },
    { name: 'Customers', icon: faUsers },
    { name: 'Orders', icon: faShoppingCart },
    { name: 'Settings', icon: faCog },
  ];

  return (
    <nav className="w-64 h-screen bg-white shadow-xl p-4 flex flex-col dark:bg-gray-800 dark:shadow-gray-900 border-r border-gray-200 dark:border-gray-700">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
            Bii POS
          </h1>
          <p className="text-xs text-gray-500 mt-1 dark:text-gray-400">Point of Sales System</p>
        </div>
        
        <ul className="space-y-2 flex-grow">
          {menuItems.map((item, index) => (
            <li key={index}>
              <a 
                href="#" 
                className={`flex items-center p-3 rounded-xl transition-all duration-200 ${
                  index === 0 
                    ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-md' 
                    : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
                }`}
              >
                <FontAwesomeIcon icon={item.icon} className="w-5 h-5 mr-3" />
                <span className="font-semibold">{item.name}</span>
              </a>
            </li>
          ))}
        </ul>
        
        <div className="mt-auto pt-4 border-t border-gray-200 dark:border-gray-700">
          <button onClick={handleLogout} className="flex items-center p-3 text-gray-700 hover:bg-gray-100 rounded-xl transition-all duration-200 dark:text-gray-300 dark:hover:bg-gray-700 w-full text-left">
            <FontAwesomeIcon icon={faSignOutAlt} className="w-5 h-5 mr-3" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </nav>
  );
}
