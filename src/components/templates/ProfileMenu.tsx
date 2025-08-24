'use client';

import { useState, useRef, useEffect } from 'react';
import { signOut, useSession } from 'next-auth/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { capitalizeFirstLetter } from '@/utils/helper';
import {
  faUser,
  faCog,
  faHistory,
  faSignOutAlt,
  faChevronDown
} from '@fortawesome/free-solid-svg-icons';

export default function ProfileMenu() {
  const { data: session } = useSession();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  const toggleProfile = () => {
    setIsProfileOpen(!isProfileOpen);
  };

  const closeProfile = () => {
    setIsProfileOpen(false);
  };

  // Close profile menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        closeProfile();
      }
    }

    if (isProfileOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isProfileOpen]);

  const handleLogout = () => {
    signOut({ 
      callbackUrl: '/login',
      redirect: true
    });
  };

  const menuItems = [
    {
      label: 'Profile',
      icon: faUser,
      onClick: () => {
        console.log('Profile clicked');
        closeProfile();
      }
    },
    {
      label: 'Account Settings',
      icon: faCog,
      onClick: () => {
        console.log('Account Settings clicked');
        closeProfile();
      }
    },
    {
      label: 'Activity Log',
      icon: faHistory,
      onClick: () => {
        console.log('Activity Log clicked');
        closeProfile();
      }
    },
    {
      label: 'Sign Out',
      icon: faSignOutAlt,
      onClick: () => {
        handleLogout();
        closeProfile();
      },
      isLogout: true
    }
  ];

  return (
    <div className="relative" ref={profileRef}>
      {/* Profile Button */}
      <button
        onClick={toggleProfile}
        className="flex items-center space-x-3 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all duration-200"
        aria-label="Profile menu"
      >
        <div className="w-9 h-9 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center text-white font-bold text-sm">
          {session?.user?.email?.[0]?.toUpperCase() || 'U'}
        </div>
        <div className="hidden md:block text-left">
          <p className="text-sm font-medium text-gray-900 dark:text-white">
            {session?.user?.email?.split('@')[0] || 'User'}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400">{session?.user?.role ? capitalizeFirstLetter(session.user.role.replace('_', ' ')) : 'User'}</p>
        </div>
        <FontAwesomeIcon 
          icon={faChevronDown} 
          className={`w-3 h-3 text-gray-500 dark:text-gray-400 transition-transform duration-200 ${
            isProfileOpen ? 'rotate-180' : ''
          }`} 
        />
      </button>

      {/* Profile Dropdown Menu */}
      {isProfileOpen && (
        <div className="absolute right-0 top-full mt-2 w-56 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden z-50 transform transition-all duration-300 ease-out">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-500 to-indigo-600 px-4 py-3 text-white">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-white bg-opacity-20 flex items-center justify-center text-white font-bold">
                {session?.user?.email?.[0]?.toUpperCase() || 'U'}
              </div>
              <div>
                <p className="font-semibold text-sm">
                  {session?.user?.email?.split('@')[0] || 'User'}
                </p>
                <p className="text-blue-100 text-xs">{session?.user?.role ? capitalizeFirstLetter(session.user.role.replace('_', ' ')) : 'Administrator'}</p>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="py-2">
            {menuItems.map((item, index) => (
                <button
                    key={index}
                    onClick={item.onClick}
                    className={`w-full flex items-center space-x-3 px-4 py-3 text-left transition-colors duration-200 ${
                    item.isLogout
                        ? 'text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20'
                        : 'text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-700'
                    }`}
                >
                    <FontAwesomeIcon 
                    icon={item.icon} 
                    className={`w-4 h-4 ${
                        item.isLogout 
                        ? 'text-red-500 dark:text-red-400' 
                        : 'text-gray-500 dark:text-gray-400'
                    }`} 
                    />
                    <span className="font-medium text-sm">{item.label}</span>
                </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}