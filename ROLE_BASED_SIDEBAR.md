# Role-Based Sidebar System

This documentation explains how the role-based sidebar system works in the Bii POS application.

## Overview

The application now supports **3 main user roles** with different access levels and menu items:

1. **SUPERADMIN** - Full system access
2. **OWNER** - Store management access  
3. **CASHIER** - Point of sale operations

## Test Users

The following test users have been created in the database:

### Super Administrator
- **Email:** `admin@biipos.com`
- **Password:** `admin123`
- **Role:** SUPERADMIN
- **Access:** All system features including user management, store management, and system analytics

### Store Owner
- **Email:** `owner@biipos.com`
- **Password:** `owner123`
- **Role:** OWNER
- **Access:** Store operations, analytics, financial reports, inventory, and staff management

### Cashier
- **Email:** `cashier@biipos.com`
- **Password:** `cashier123`
- **Role:** CASHIER
- **Access:** Point of sale, transactions, orders, and basic settings

## Role-Based Menu Items

### SUPERADMIN Menu Items
- Dashboard (analytics overview)
- System Admin (system administration panel)
- User Management (manage all users)
- Store Management (manage all stores)
- System Analytics (system-wide reports)
- Store Analytics
- Financial Reports
- Store Settings
- Inventory Management
- Product Management
- Staff Management
- Customer Management
- Point of Sale
- Transactions
- Orders
- Settings

### OWNER Menu Items
- Dashboard
- Store Analytics
- Financial Reports
- Store Settings
- Inventory Management
- Product Management
- Staff Management
- Customer Management
- Point of Sale
- Transactions
- Orders
- Settings

### CASHIER Menu Items
- Dashboard
- Point of Sale
- Transactions
- Orders
- Settings

## Features

### 1. Dynamic Menu Display
- Menu items are filtered based on the logged-in user's role
- Each menu item shows appropriate icons and descriptions
- Active page highlighting works for all role-based menus

### 2. User Role Indicator
- **Full Sidebar:** Shows user name and role badge with color coding
  - SUPERADMIN: Red badge
  - OWNER: Blue badge
  - CASHIER: Green badge
- **Minimized Sidebar:** Shows role icon with tooltip containing user info

### 3. Enhanced Tooltips
- In minimized mode, tooltips show menu item name and description
- User role tooltips show full name and role information

### 4. Responsive Design
- Works seamlessly across desktop, tablet, and mobile devices
- Maintains role-based functionality in all screen sizes

## How to Test

1. **Start the development server:**
   ```bash
   npm run dev
   ```

2. **Seed the database (if not already done):**
   ```bash
   npm run db:seed
   ```

3. **Login with different user roles:**
   - Visit `http://localhost:3000/login`
   - Use the test credentials above
   - Observe how the sidebar changes based on the role

4. **Test Role-Based Navigation:**
   - Try accessing different menu items
   - Notice how each role has access to different features
   - Check that role indicators are displayed correctly

## Technical Implementation

### Files Modified/Created:
- `src/utils/roleBasedMenu.ts` - Role-based menu configuration and utilities
- `src/components/templates/Siderbar.tsx` - Updated sidebar with role support
- `prisma/seed.ts` - Added test users for all roles

### Key Functions:
- `getMenuItemsForRole(role)` - Filters menu items by user role
- `hasAccessToPath(role, path)` - Checks if user can access a specific path
- `getRoleDisplayName(role)` - Returns human-readable role name
- `getRoleColor(role)` - Returns role-specific color coding

## Permissions System

The role-based permissions are defined in `rolePermissions` object:

```typescript
export const rolePermissions = {
  canManageUsers: (role) => role === 'SUPERADMIN',
  canManageStores: (role) => role === 'SUPERADMIN',
  canViewAnalytics: (role) => ['SUPERADMIN', 'OWNER'].includes(role),
  canManageProducts: (role) => ['SUPERADMIN', 'OWNER'].includes(role),
  canManageStaff: (role) => ['SUPERADMIN', 'OWNER'].includes(role),
  canProcessSales: (role) => ['SUPERADMIN', 'OWNER', 'CASHIER'].includes(role),
  canViewTransactions: (role) => ['SUPERADMIN', 'OWNER', 'CASHIER'].includes(role),
  canManageInventory: (role) => ['SUPERADMIN', 'OWNER'].includes(role),
  canViewFinancials: (role) => ['SUPERADMIN', 'OWNER'].includes(role),
};
```

This allows for fine-grained control over feature access throughout the application.

## Future Enhancements

- Add middleware for route protection based on roles
- Implement page-level permission checks
- Add audit logging for role-based actions
- Create admin interface for role management
- Add support for custom role permissions