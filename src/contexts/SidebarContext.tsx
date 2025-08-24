'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

interface SidebarContextType {
  isSidebarOpen: boolean;
  isMinimized: boolean;
  toggleSidebar: () => void;
  toggleMinimize: () => void;
  closeSidebar: () => void;
  openSidebar: () => void;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
}

const SidebarContext = createContext<SidebarContextType | undefined>(undefined);

export function SidebarProvider({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  // Check screen size and set appropriate states
  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;
      
      setIsMobile(width < 768);
      setIsTablet(width >= 768 && width < 1024);
      setIsDesktop(width >= 1024);
      
      // Set initial sidebar state based on screen size
      if (width >= 1024) {
        // Desktop: sidebar open by default
        setIsSidebarOpen(true);
      } else {
        // Mobile and tablet: sidebar closed by default
        setIsSidebarOpen(false);
      }
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);

    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const toggleSidebar = () => {
    if (isDesktop) {
      // On desktop, toggle between minimized and full sidebar
      if (isSidebarOpen) {
        if (isMinimized) {
          setIsMinimized(false); // Expand to full
        } else {
          setIsMinimized(true); // Minimize to icons only
        }
      } else {
        setIsSidebarOpen(true); // Open sidebar
        setIsMinimized(false); // Open in full mode
      }
    } else {
      // On mobile/tablet, simple open/close
      setIsSidebarOpen(!isSidebarOpen);
    }
  };
  
  const toggleMinimize = () => {
    if (isDesktop && isSidebarOpen) {
      setIsMinimized(!isMinimized);
    }
  };
  
  const closeSidebar = () => {
    setIsSidebarOpen(false);
    setIsMinimized(false);
  };
  
  const openSidebar = () => {
    setIsSidebarOpen(true);
    setIsMinimized(false);
  };

  return (
    <SidebarContext.Provider value={{
      isSidebarOpen,
      isMinimized,
      toggleSidebar,
      toggleMinimize,
      closeSidebar,
      openSidebar,
      isMobile,
      isTablet,
      isDesktop
    }}>
      {children}
    </SidebarContext.Provider>
  );
}

export function useSidebar() {
  const context = useContext(SidebarContext);
  if (context === undefined) {
    throw new Error('useSidebar must be used within a SidebarProvider');
  }
  return context;
}