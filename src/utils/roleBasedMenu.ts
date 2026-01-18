import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import {
  faChartLine,
  faChartBar,
  faBox,
  faUsers,
  faStore,
  faUserShield,
  faReceipt,
  faCashRegister,
  faUserCog,
  faBuilding,
  faWarehouse,
  faFileAlt,
  faShieldAlt,
  faCogs,
  faList
} from '@fortawesome/free-solid-svg-icons';

// Define GlobalRole type to match Prisma schema
export type GlobalRole = 'SUPERADMIN' | 'SUPPORT' | 'OWNER' | 'CASHIER';

export interface HierarchicalMenuItem {
  id: string;
  name: string;
  icon: IconDefinition;
  path?: string; // Optional for parent items
  roles: GlobalRole[];
  description?: string;
  children?: HierarchicalMenuItem[];
  level: 1 | 2 | 3; // Supports up to 3 levels
  parentId?: string;
}

// Define hierarchical menu items with 3-level structure
export const hierarchicalMenuItems: HierarchicalMenuItem[] = [
  // Level 1: Dashboard - Available to all roles
  {
    id: 'dashboard',
    name: 'Dashboard',
    icon: faChartLine,
    path: '/dashboard',
    roles: ['SUPERADMIN', 'OWNER', 'CASHIER'],
    description: 'Main overview and analytics',
    level: 1
  },
  
  // Level 1: System Administration (SUPERADMIN only)
  {
    id: 'system-admin',
    name: 'System Administration',
    icon: faUserShield,
    roles: ['SUPERADMIN'],
    description: 'System-wide administration',
    level: 1,
    children: [
      {
        id: 'user-management',
        name: 'User Management',
        icon: faUsers,
        roles: ['SUPERADMIN'],
        description: 'Manage system users',
        level: 2,
        parentId: 'system-admin',
        children: [
          {
            id: 'user-list',
            name: 'User List',
            icon: faList,
            path: '/administration/users',
            roles: ['SUPERADMIN'],
            description: 'View all users',
            level: 3,
            parentId: 'user-management'
          },
          {
            id: 'user-roles',
            name: 'Role Management',
            icon: faShieldAlt,
            path: '/administration/roles',
            roles: ['SUPERADMIN'],
            description: 'Manage user roles',
            level: 3,
            parentId: 'user-management'
          }
        ]
      },
      {
        id: 'store-management',
        name: 'Store Management',
        icon: faBuilding,
        roles: ['SUPERADMIN'],
        description: 'Manage all stores',
        level: 2,
        parentId: 'system-admin',
        children: [
          {
            id: 'store-list',
            name: 'Store List',
            icon: faList,
            path: '/administration/stores',
            roles: ['SUPERADMIN'],
            description: 'View all stores',
            level: 3,
            parentId: 'store-management'
          },
          {
            id: 'subscription-management',
            name: 'Subscription Management',
            icon: faReceipt,
            path: '/administration/subscriptions',
            roles: ['SUPERADMIN'],
            description: 'Manage store subscriptions',
            level: 3,
            parentId: 'store-management'
          },
          {
            id: 'subscription-plans',
            name: 'Subscription Plans',
            icon: faReceipt,
            path: '/administration/subscriptions/plans',
            roles: ['SUPERADMIN'],
            description: 'Manage subscription packages',
            level: 3,
            parentId: 'store-management'
          },
          // {
          //   id: 'store-create',
          //   name: 'Create Store',
          //   icon: faPlus,
          //   path: '/admin/stores/create',
          //   roles: ['SUPERADMIN'],
          //   description: 'Add new store',
          //   level: 3,
          //   parentId: 'store-management'
          // },
          // {
          //   id: 'store-settings',
          //   name: 'Global Settings',
          //   icon: faCogs,
          //   path: '/admin/stores/settings',
          //   roles: ['SUPERADMIN'],
          //   description: 'Global store settings',
          //   level: 3,
          //   parentId: 'store-management'
          // }
        ]
      },
      {
        id: 'system-reports',
        name: 'System Reports',
        icon: faFileAlt,
        roles: ['SUPERADMIN'],
        description: 'System-wide reports',
        level: 2,
        parentId: 'system-admin',
        children: [
          // {
          //   id: 'analytics-reports',
          //   name: 'Analytics Reports',
          //   icon: faChartPie,
          //   path: '/admin/reports/analytics',
          //   roles: ['SUPERADMIN'],
          //   description: 'System analytics',
          //   level: 3,
          //   parentId: 'system-reports'
          // },
          // {
          //   id: 'audit-logs',
          //   name: 'Audit Logs',
          //   icon: faHistory,
          //   path: '/admin/reports/audit',
          //   roles: ['SUPERADMIN'],
          //   description: 'System audit trails',
          //   level: 3,
          //   parentId: 'system-reports'
          // },
          // {
          //   id: 'security-reports',
          //   name: 'Security Reports',
          //   icon: faShieldAlt,
          //   path: '/admin/reports/security',
          //   roles: ['SUPERADMIN'],
          //   description: 'Security analysis',
          //   level: 3,
          //   parentId: 'system-reports'
          // }
        ]
      },
      {
        id: 'system-config',
        name: 'System Configuration',
        icon: faCogs,
        roles: ['SUPERADMIN'],
        description: 'System settings',
        level: 2,
        parentId: 'system-admin',
        children: [
          // {
          //   id: 'api-keys',
          //   name: 'API Keys',
          //   icon: faKey,
          //   path: '/admin/config/api-keys',
          //   roles: ['SUPERADMIN'],
          //   description: 'Manage API keys',
          //   level: 3,
          //   parentId: 'system-config'
          // },
          // {
          //   id: 'notifications',
          //   name: 'Notifications',
          //   icon: faBell,
          //   path: '/admin/config/notifications',
          //   roles: ['SUPERADMIN'],
          //   description: 'Notification settings',
          //   level: 3,
          //   parentId: 'system-config'
          // },
          // {
          //   id: 'support-center',
          //   name: 'Support Center',
          //   icon: faHeadset,
          //   path: '/admin/config/support',
          //   roles: ['SUPERADMIN'],
          //   description: 'Support configuration',
          //   level: 3,
          //   parentId: 'system-config'
          // }
        ]
      }
    ]
  },
  
  // Level 1: Store Operations (OWNER & SUPERADMIN)
  {
    id: 'store-operations',
    name: 'Store Operations',
    icon: faStore,
    roles: ['SUPERADMIN', 'OWNER'],
    description: 'Store management and operations',
    level: 1,
    children: [
      {
        id: 'store-info',
        name: 'Store Information',
        icon: faBuilding,
        path: '/store',
        roles: ['SUPERADMIN', 'OWNER'],
        description: 'Store details and settings',
        level: 2,
        parentId: 'store-operations'
      },
      {
        id: 'inventory',
        name: 'Inventory Management',
        icon: faWarehouse,
        roles: ['SUPERADMIN', 'OWNER'],
        description: 'Manage inventory and stock',
        level: 2,
        parentId: 'store-operations',
        children: [
          // {
          //   id: 'inventory-overview',
          //   name: 'Inventory Overview',
          //   icon: faEye,
          //   path: '/inventory',
          //   roles: ['SUPERADMIN', 'OWNER'],
          //   description: 'View inventory status',
          //   level: 3,
          //   parentId: 'inventory'
          // },
          // {
          //   id: 'inventory-adjustments',
          //   name: 'Stock Adjustments',
          //   icon: faEdit,
          //   path: '/inventory/adjustments',
          //   roles: ['SUPERADMIN', 'OWNER'],
          //   description: 'Adjust stock levels',
          //   level: 3,
          //   parentId: 'inventory'
          // },
          // {
          //   id: 'inventory-alerts',
          //   name: 'Low Stock Alerts',
          //   icon: faExclamationTriangle,
          //   path: '/inventory/alerts',
          //   roles: ['SUPERADMIN', 'OWNER'],
          //   description: 'Manage stock alerts',
          //   level: 3,
          //   parentId: 'inventory'
          // }
        ]
      },
      {
        id: 'products',
        name: 'Product Management',
        icon: faBox,
        roles: ['SUPERADMIN', 'OWNER'],
        description: 'Manage products and categories',
        level: 2,
        parentId: 'store-operations',
        children: [
          {
            id: 'product-list',
            name: 'Product List',
            icon: faList,
            path: '/products',
            roles: ['SUPERADMIN', 'OWNER'],
            description: 'View all products',
            level: 3,
            parentId: 'products'
          },
          // {
          //   id: 'product-categories',
          //   name: 'Categories',
          //   icon: faFolder,
          //   path: '/products/categories',
          //   roles: ['SUPERADMIN', 'OWNER'],
          //   description: 'Manage categories',
          //   level: 3,
          //   parentId: 'products'
          // },
          // {
          //   id: 'product-create',
          //   name: 'Add Product',
          //   icon: faPlus,
          //   path: '/products/create',
          //   roles: ['SUPERADMIN', 'OWNER'],
          //   description: 'Add new product',
          //   level: 3,
          //   parentId: 'products'
          // }
        ]
      },
      {
        id: 'staff-management',
        name: 'Staff Management',
        icon: faUserCog,
        roles: ['SUPERADMIN', 'OWNER'],
        description: 'Manage store employees',
        level: 2,
        parentId: 'store-operations',
        children: [
          // {
          //   id: 'staff-list',
          //   name: 'Staff List',
          //   icon: faUsers,
          //   path: '/staff',
          //   roles: ['SUPERADMIN', 'OWNER'],
          //   description: 'View all staff',
          //   level: 3,
          //   parentId: 'staff-management'
          // },
          // {
          //   id: 'staff-schedule',
          //   name: 'Scheduling',
          //   icon: faCalendarAlt,
          //   path: '/staff/schedule',
          //   roles: ['SUPERADMIN', 'OWNER'],
          //   description: 'Manage schedules',
          //   level: 3,
          //   parentId: 'staff-management'
          // },
          // {
          //   id: 'staff-performance',
          //   name: 'Performance',
          //   icon: faChartBar,
          //   path: '/staff/performance',
          //   roles: ['SUPERADMIN', 'OWNER'],
          //   description: 'Staff performance',
          //   level: 3,
          //   parentId: 'staff-management'
          // }
        ]
      }
    ]
  },
  
  // Level 1: Sales & Analytics (OWNER & SUPERADMIN)
  {
    id: 'sales-analytics',
    name: 'Sales & Analytics',
    icon: faChartBar,
    roles: ['SUPERADMIN', 'OWNER'],
    description: 'Sales data and analytics',
    level: 1,
    children: [
      // {
      //   id: 'sales-overview',
      //   name: 'Sales Overview',
      //   icon: faChartLine,
      //   path: '/analytics',
      //   roles: ['SUPERADMIN', 'OWNER'],
      //   description: 'Sales performance overview',
      //   level: 2,
      //   parentId: 'sales-analytics'
      // },
      // {
      //   id: 'financial-reports',
      //   name: 'Financial Reports',
      //   icon: faMoneyBill,
      //   roles: ['SUPERADMIN', 'OWNER'],
      //   description: 'Financial analysis',
      //   level: 2,
      //   parentId: 'sales-analytics',
      //   children: [
      //     {
      //       id: 'revenue-reports',
      //       name: 'Revenue Reports',
      //       icon: faChartPie,
      //       path: '/finance/revenue',
      //       roles: ['SUPERADMIN', 'OWNER'],
      //       description: 'Revenue analysis',
      //       level: 3,
      //       parentId: 'financial-reports'
      //     },
      //     {
      //       id: 'profit-loss',
      //       name: 'Profit & Loss',
      //       icon: faFileAlt,
      //       path: '/finance/profit-loss',
      //       roles: ['SUPERADMIN', 'OWNER'],
      //       description: 'P&L statements',
      //       level: 3,
      //       parentId: 'financial-reports'
      //     },
      //     {
      //       id: 'tax-reports',
      //       name: 'Tax Reports',
      //       icon: faReceipt,
      //       path: '/finance/tax',
      //       roles: ['SUPERADMIN', 'OWNER'],
      //       description: 'Tax documentation',
      //       level: 3,
      //       parentId: 'financial-reports'
      //     }
      //   ]
      // },
      // {
      //   id: 'customer-analytics',
      //   name: 'Customer Analytics',
      //   icon: faUsers,
      //   roles: ['SUPERADMIN', 'OWNER'],
      //   description: 'Customer insights',
      //   level: 2,
      //   parentId: 'sales-analytics',
      //   children: [
      //     {
      //       id: 'customer-list',
      //       name: 'Customer Database',
      //       icon: faDatabase,
      //       path: '/customers',
      //       roles: ['SUPERADMIN', 'OWNER'],
      //       description: 'Customer information',
      //       level: 3,
      //       parentId: 'customer-analytics'
      //     },
      //     {
      //       id: 'loyalty-program',
      //       name: 'Loyalty Program',
      //       icon: faCheckCircle,
      //       path: '/customers/loyalty',
      //       roles: ['SUPERADMIN', 'OWNER'],
      //       description: 'Customer loyalty',
      //       level: 3,
      //       parentId: 'customer-analytics'
      //     },
      //     {
      //       id: 'customer-insights',
      //       name: 'Customer Insights',
      //       icon: faChartPie,
      //       path: '/customers/insights',
      //       roles: ['SUPERADMIN', 'OWNER'],
      //       description: 'Customer behavior',
      //       level: 3,
      //       parentId: 'customer-analytics'
      //     }
      //   ]
      // }
    ]
  },
  
  // Level 1: Point of Sale (All roles)
  {
    id: 'point-of-sale',
    name: 'Point of Sale',
    icon: faCashRegister,
    roles: ['SUPERADMIN', 'OWNER', 'CASHIER'],
    description: 'Sales transactions',
    level: 1,
    children: [
      {
        id: 'pos-terminal',
        name: 'POS Terminal',
        icon: faCashRegister,
        path: '/pos',
        roles: ['SUPERADMIN', 'OWNER', 'CASHIER'],
        description: 'Process sales',
        level: 2,
        parentId: 'point-of-sale'
      },
      {
        id: 'transactions',
        name: 'Transactions',
        icon: faReceipt,
        roles: ['SUPERADMIN', 'OWNER', 'CASHIER'],
        description: 'Transaction history',
        level: 2,
        parentId: 'point-of-sale',
        children: [
          // {
          //   id: 'transaction-history',
          //   name: 'Transaction History',
          //   icon: faHistory,
          //   path: '/transactions',
          //   roles: ['SUPERADMIN', 'OWNER', 'CASHIER'],
          //   description: 'View transactions',
          //   level: 3,
          //   parentId: 'transactions'
          // },
          // {
          //   id: 'daily-sales',
          //   name: 'Daily Sales',
          //   icon: faChartLine,
          //   path: '/transactions/daily',
          //   roles: ['SUPERADMIN', 'OWNER', 'CASHIER'],
          //   description: 'Daily sales summary',
          //   level: 3,
          //   parentId: 'transactions'
          // }
        ]
      },
      // {
      //   id: 'orders',
      //   name: 'Order Management',
      //   icon: faShoppingCart,
      //   path: '/orders',
      //   roles: ['SUPERADMIN', 'OWNER', 'CASHIER'],
      //   description: 'Manage customer orders',
      //   level: 2,
      //   parentId: 'point-of-sale'
      // }
    ]
  },
  
  // Level 1: Settings (All roles)
  // {
  //   id: 'settings',
  //   name: 'Settings',
  //   icon: faCog,
  //   path: '/settings',
  //   roles: ['SUPERADMIN', 'OWNER', 'CASHIER'],
  //   description: 'Personal settings and preferences',
  //   level: 1
  // }
];
// Utility function to filter hierarchical menu items based on user role
export const getHierarchicalMenuItemsForRole = (userRole: GlobalRole): HierarchicalMenuItem[] => {
  const filterItemsByRole = (items: HierarchicalMenuItem[]): HierarchicalMenuItem[] => {
    return items
      .filter(item => item.roles.includes(userRole))
      .map(item => ({
        ...item,
        children: item.children ? filterItemsByRole(item.children) : undefined
      }))
      .filter(item => {
        // Keep items that either have a path or have children
        return item.path || (item.children && item.children.length > 0);
      });
  };
  
  return filterItemsByRole(hierarchicalMenuItems);
};

// Legacy support - keep the old flat structure for backward compatibility
export interface MenuItem {
  name: string;
  icon: IconDefinition;
  path: string;
  roles: GlobalRole[];
  description?: string;
}

// Convert hierarchical menu to flat structure for backward compatibility
export const getFlatMenuItemsForRole = (userRole: GlobalRole): MenuItem[] => {
  const flattenItems = (items: HierarchicalMenuItem[]): MenuItem[] => {
    const flattened: MenuItem[] = [];
    
    items.forEach(item => {
      if (item.path && item.roles.includes(userRole)) {
        flattened.push({
          name: item.name,
          icon: item.icon,
          path: item.path,
          roles: item.roles,
          description: item.description
        });
      }
      
      if (item.children) {
        flattened.push(...flattenItems(item.children));
      }
    });
    
    return flattened;
  };
  
  return flattenItems(hierarchicalMenuItems);
};

// Keep backward compatibility
export const getMenuItemsForRole = getFlatMenuItemsForRole;
export const menuItems = getFlatMenuItemsForRole('SUPERADMIN'); // Default export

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
