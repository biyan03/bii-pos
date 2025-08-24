'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: Date;
  read: boolean;
}

interface NotificationContextType {
  notifications: NotificationItem[];
  isNotificationOpen: boolean;
  toggleNotification: () => void;
  closeNotification: () => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  unreadCount: number;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);

  // Sample notifications for demo
  useEffect(() => {
    const sampleNotifications: NotificationItem[] = [
      {
        id: '1',
        title: 'New Order Received',
        message: 'Order #12345 has been placed by John Smith',
        type: 'success',
        timestamp: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
        read: false
      },
      {
        id: '2',
        title: 'Low Stock Alert',
        message: 'Coffee Beans inventory is running low (8 units remaining)',
        type: 'warning',
        timestamp: new Date(Date.now() - 15 * 60 * 1000), // 15 minutes ago
        read: false
      },
      {
        id: '3',
        title: 'Payment Processed',
        message: 'Payment of $245.50 has been successfully processed',
        type: 'info',
        timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
        read: true
      },
      {
        id: '4',
        title: 'System Update',
        message: 'POS system has been updated to version 2.1.0',
        type: 'info',
        timestamp: new Date(Date.now() - 60 * 60 * 1000), // 1 hour ago
        read: true
      },
      {
        id: '5',
        title: 'Daily Report Ready',
        message: 'Your daily sales report is now available for download',
        type: 'success',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        read: false
      }
    ];

    setNotifications(sampleNotifications);
  }, []);

  const toggleNotification = () => {
    setIsNotificationOpen(!isNotificationOpen);
  };

  const closeNotification = () => {
    setIsNotificationOpen(false);
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id 
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, read: true }))
    );
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <NotificationContext.Provider value={{
      notifications,
      isNotificationOpen,
      toggleNotification,
      closeNotification,
      markAsRead,
      markAllAsRead,
      unreadCount
    }}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotification() {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
}