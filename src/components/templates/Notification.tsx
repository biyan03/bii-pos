'use client';

import { useNotification } from '@/contexts/NotificationContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCheck,
  faCheckDouble,
  faInfoCircle,
  faExclamationTriangle,
  faCheckCircle,
  faTimesCircle,
  faTimes
} from '@fortawesome/free-solid-svg-icons';
import { useEffect, useRef } from 'react';

export default function Notification() {
  const {
    notifications,
    isNotificationOpen,
    closeNotification,
    markAsRead,
    markAllAsRead
  } = useNotification();

  const notificationRef = useRef<HTMLDivElement>(null);

  // Close notification when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        closeNotification();
      }
    }

    if (isNotificationOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isNotificationOpen, closeNotification]);

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'success':
        return { icon: faCheckCircle, color: 'text-green-500' };
      case 'warning':
        return { icon: faExclamationTriangle, color: 'text-yellow-500' };
      case 'error':
        return { icon: faTimesCircle, color: 'text-red-500' };
      default:
        return { icon: faInfoCircle, color: 'text-blue-500' };
    }
  };

  const formatTimestamp = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  if (!isNotificationOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div className="fixed inset-0  bg-black/40" />
      
      {/* Notification Panel */}
      <div
        ref={notificationRef}
        className="absolute top-16 right-6 w-96 max-w-[calc(100vw-3rem)] bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden transform transition-all duration-300 ease-out"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 px-6 py-4 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">Notifications</h3>
              <p className="text-blue-100 text-sm">
                {notifications.filter(n => !n.read).length} unread messages
              </p>
            </div>
            <div className="flex items-center space-x-2">
              {/* Mark all as read */}
              {notifications.some(n => !n.read) && (
                <button
                  onClick={markAllAsRead}
                  className="p-2 hover:bg-blue-600 rounded-lg transition-colors duration-200"
                  title="Mark all as read"
                >
                  <FontAwesomeIcon icon={faCheckDouble} className="w-4 h-4" />
                </button>
              )}
              
              {/* Close button */}
              <button
                onClick={closeNotification}
                className="p-2 hover:bg-blue-600 rounded-lg transition-colors duration-200"
                title="Close"
              >
                <FontAwesomeIcon icon={faTimes} className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Notification List */}
        <div className="max-h-96 overflow-y-auto scrollbar-thin smooth-scroll">
          {notifications.length === 0 ? (
            <div className="p-8 text-center text-gray-500 dark:text-gray-400">
              <FontAwesomeIcon icon={faInfoCircle} className="w-12 h-12 mx-auto mb-3 text-gray-300 dark:text-gray-600" />
              <p className="text-lg font-medium mb-1">No notifications</p>
              <p className="text-sm">You&apos;re all caught up!</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {notifications.map((notification) => {
                const { icon, color } = getNotificationIcon(notification.type);
                
                return (
                  <div
                    key={notification.id}
                    className={`p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 cursor-pointer ${
                      !notification.read ? 'bg-blue-50 dark:bg-blue-900/20' : ''
                    }`}
                    onClick={() => markAsRead(notification.id)}
                  >
                    <div className="flex items-start space-x-3">
                      {/* Icon */}
                      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                        notification.type === 'success' ? 'bg-green-100 dark:bg-green-900/20' :
                        notification.type === 'warning' ? 'bg-yellow-100 dark:bg-yellow-900/20' :
                        notification.type === 'error' ? 'bg-red-100 dark:bg-red-900/20' :
                        'bg-blue-100 dark:bg-blue-900/20'
                      }`}>
                        <FontAwesomeIcon icon={icon} className={`w-4 h-4 ${color}`} />
                      </div>
                      
                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className={`text-sm font-medium text-gray-900 dark:text-white ${
                            !notification.read ? 'font-semibold' : ''
                          }`}>
                            {notification.title}
                          </p>
                          <div className="flex items-center space-x-2">
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              {formatTimestamp(notification.timestamp)}
                            </span>
                            {!notification.read && (
                              <div className="w-2 h-2 bg-blue-500 rounded-full" />
                            )}
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                          {notification.message}
                        </p>
                      </div>
                      
                      {/* Mark as read button */}
                      {!notification.read && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            markAsRead(notification.id);
                          }}
                          className="flex-shrink-0 p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition-colors duration-200"
                          title="Mark as read"
                        >
                          <FontAwesomeIcon icon={faCheck} className="w-3 h-3 text-gray-500 dark:text-gray-400" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {notifications.length > 0 && (
          <div className="bg-gray-50 dark:bg-gray-700 px-6 py-3 border-t border-gray-200 dark:border-gray-600">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {notifications.length} total notifications
              </span>
              <button className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-medium transition-colors duration-200">
                View All
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
