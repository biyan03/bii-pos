import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import {
  faChartLine,
  faChartBar,
  faMoneyBill,
  faBox,
  faUsers,
  faShoppingCart,
  faCog,
  faStore,
  faUserShield,
  faDatabase,
  faReceipt,
  faCashRegister,
  faUserCog,
  faBuilding,
  faWarehouse,
  faFileAlt,
  faClipboardList,
  faTags,
  faShieldAlt,
  faChartPie,
  faBell,
  faCalendarAlt,
  faHeadset,
  faCogs,
  faLock,
  faKey
} from '@fortawesome/free-solid-svg-icons';

// Define GlobalRole type to match Prisma schema
export type GlobalRole = 'SUPERADMIN' | 'SUPPORT' | 'OWNER' | 'CASHIER';

export interface MenuItem {
  name: string;
  icon: IconDefinition;
  path: string;
  roles: GlobalRole[];
  description?: string;
}

// Define menu items with role-based access
export const menuItems: MenuItem[] = [
  // Dashboard - Available to all roles
  {
    name: 'Dashboard',
    icon: faChartLine,
    path: '/dashboard',
    roles: ['SUPERADMIN', 'OWNER', 'CASHIER'],
    description: 'Main overview and analytics'
  },
  
  // SUPERADMIN specific menu items
  {
    name: 'System Admin',
    icon: faUserShield,
    path: '/admin',
    roles: ['SUPERADMIN'],
    description: 'System administration panel'
  },
  {
    name: 'User Management',
    icon: faUsers,
    path: '/admin/users',
    roles: ['SUPERADMIN'],
    description: 'Manage all users in the system'
  },
  {
    name: 'Store Management',
    icon: faBuilding,
    path: '/admin/stores',
    roles: ['SUPERADMIN'],
    description: 'Manage all stores'
  },
  {
    name: 'System Analytics',
    icon: faDatabase,
    path: '/admin/analytics',
    roles: ['SUPERADMIN'],
    description: 'System-wide analytics and reports'
  },
  {
    name: 'Security Center',
    icon: faShieldAlt,
    path: '/admin/security',
    roles: ['SUPERADMIN'],
    description: 'Security settings and audit logs'
  },
  {
    name: 'System Reports',
    icon: faFileAlt,
    path: '/admin/reports',
    roles: ['SUPERADMIN'],
    description: 'Generate system-wide reports'
  },
  {
    name: 'Notifications',
    icon: faBell,
    path: '/admin/notifications',
    roles: ['SUPERADMIN'],
    description: 'System notification management'
  },
  {
    name: 'Support Center',
    icon: faHeadset,
    path: '/admin/support',
    roles: ['SUPERADMIN'],
    description: 'Customer support management'
  },
  {
    name: 'System Config',
    icon: faCogs,
    path: '/admin/config',
    roles: ['SUPERADMIN'],
    description: 'Global system configuration'
  },
  {
    name: 'Access Control',
    icon: faLock,
    path: '/admin/access',
    roles: ['SUPERADMIN'],
    description: 'Role and permission management'
  },
  {
    name: 'API Keys',
    icon: faKey,
    path: '/admin/api-keys',
    roles: ['SUPERADMIN'],
    description: 'API key management'
  },
  
  // OWNER specific menu items
  {
    name: 'Store Analytics',
    icon: faChartBar,
    path: '/analytics',
    roles: ['SUPERADMIN', 'OWNER'],
    description: 'Store performance analytics'
  },
  {
    name: 'Financial Reports',
    icon: faMoneyBill,
    path: '/finance',
    roles: ['SUPERADMIN', 'OWNER'],
    description: 'Financial reports and revenue tracking'
  },
  {
    name: 'Store Settings',
    icon: faStore,
    path: '/store',
    roles: ['SUPERADMIN', 'OWNER'],
    description: 'Store information and configuration'
  },
  {
    name: 'Inventory Management',
    icon: faWarehouse,
    path: '/inventory',
    roles: ['SUPERADMIN', 'OWNER'],
    description: 'Manage store inventory and stock'
  },
  {
    name: 'Product Management',
    icon: faBox,
    path: '/products',
    roles: ['SUPERADMIN', 'OWNER'],
    description: 'Manage products and categories'
  },
  {
    name: 'Staff Management',
    icon: faUserCog,
    path: '/staff',
    roles: ['SUPERADMIN', 'OWNER'],
    description: 'Manage store employees'
  },
  {
    name: 'Customer Management',
    icon: faUsers,
    path: '/customers',
    roles: ['SUPERADMIN', 'OWNER'],
    description: 'Customer database and loyalty'
  },
  {
    name: 'Promotions',
    icon: faTags,
    path: '/promotions',
    roles: ['SUPERADMIN', 'OWNER'],
    description: 'Manage discounts and promotions'
  },
  {
    name: 'Sales Reports',
    icon: faChartPie,
    path: '/reports/sales',
    roles: ['SUPERADMIN', 'OWNER'],
    description: 'Detailed sales performance reports'
  },
  {
    name: 'Task Management',
    icon: faClipboardList,
    path: '/tasks',
    roles: ['SUPERADMIN', 'OWNER'],
    description: 'Manage store tasks and activities'
  },
  {
    name: 'Schedule',
    icon: faCalendarAlt,
    path: '/schedule',
    roles: ['SUPERADMIN', 'OWNER'],
    description: 'Staff scheduling and shifts'
  },
  
  // CASHIER and OWNER menu items
  {
    name: 'Point of Sale',
    icon: faCashRegister,
    path: '/pos',
    roles: ['SUPERADMIN', 'OWNER', 'CASHIER'],
    description: 'Process sales transactions'
  },
  {
    name: 'Transactions',
    icon: faReceipt,
    path: '/transactions',
    roles: ['SUPERADMIN', 'OWNER', 'CASHIER'],
    description: 'View transaction history'
  },
  {
    name: 'Orders',
    icon: faShoppingCart,
    path: '/orders',
    roles: ['SUPERADMIN', 'OWNER', 'CASHIER'],
    description: 'Manage customer orders'
  },
  
  // Available to all roles
  {
    name: 'Settings',
    icon: faCog,
    path: '/settings',
    roles: ['SUPERADMIN', 'OWNER', 'CASHIER'],
    description: 'Personal settings and preferences'
  }
];

// Utility function to filter menu items based on user role
export const getMenuItemsForRole = (userRole: GlobalRole): MenuItem[] => {
  return menuItems.filter(item => item.roles.includes(userRole));
};

// Utility function to check if user has access to a specific path
export const hasAccessToPath = (userRole: GlobalRole, path: string): boolean => {
  const allowedItems = getMenuItemsForRole(userRole);
  return allowedItems.some(item => item.path === path);
};

// Role display utilities
export const getRoleDisplayName = (role: GlobalRole): string => {
  switch (role) {
    case 'SUPERADMIN':
      return 'Super Administrator';
    case 'OWNER':
      return 'Store Owner';
    case 'CASHIER':
      return 'Cashier';
    case 'SUPPORT':
      return 'Support Staff';
    default:
      return 'User';
  }
};

export const getRoleColor = (role: GlobalRole): string => {
  switch (role) {
    case 'SUPERADMIN':
      return 'bg-red-500 text-white';
    case 'OWNER':
      return 'bg-blue-500 text-white';
    case 'CASHIER':
      return 'bg-green-500 text-white';
    case 'SUPPORT':
      return 'bg-orange-500 text-white';
    default:
      return 'bg-gray-500 text-white';
  }
};

// Role permissions for features
export const rolePermissions = {
  canManageUsers: (role: GlobalRole): boolean => role === 'SUPERADMIN',
  canManageStores: (role: GlobalRole): boolean => role === 'SUPERADMIN',
  canViewAnalytics: (role: GlobalRole): boolean => ['SUPERADMIN', 'OWNER'].includes(role),
  canManageProducts: (role: GlobalRole): boolean => ['SUPERADMIN', 'OWNER'].includes(role),
  canManageStaff: (role: GlobalRole): boolean => ['SUPERADMIN', 'OWNER'].includes(role),
  canProcessSales: (role: GlobalRole): boolean => ['SUPERADMIN', 'OWNER', 'CASHIER'].includes(role),
  canViewTransactions: (role: GlobalRole): boolean => ['SUPERADMIN', 'OWNER', 'CASHIER'].includes(role),
  canManageInventory: (role: GlobalRole): boolean => ['SUPERADMIN', 'OWNER'].includes(role),
  canViewFinancials: (role: GlobalRole): boolean => ['SUPERADMIN', 'OWNER'].includes(role),
};