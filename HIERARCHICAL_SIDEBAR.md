# 3-Level Hierarchical Sidebar Implementation

This document outlines the implementation of a 3-level hierarchical menu system for the Bii POS application sidebar, supporting nested menu structures with collapsible sections and role-based access control.

## Overview

The hierarchical sidebar provides an organized, scalable navigation experience with up to 3 levels of menu nesting. This system allows for better organization of features into logical groupings while maintaining the role-based access control system.

## Features Implemented

### 🎯 **Core Hierarchical Features**

#### **1. 3-Level Menu Structure**
- **Level 1**: Top-level categories (e.g., "System Administration", "Store Operations")
- **Level 2**: Sub-categories within each section (e.g., "User Management", "Inventory Management")
- **Level 3**: Specific pages/actions (e.g., "User List", "Create User", "Role Management")

#### **2. Collapsible Navigation**
- **Expand/Collapse**: Click parent items to reveal/hide children
- **Visual Indicators**: Chevron icons show expand/collapse state
- **Smooth Animations**: 300ms transitions for expanding/collapsing
- **State Persistence**: Expanded state maintained during navigation

#### **3. Role-Based Filtering**
- **Hierarchical Filtering**: Entire menu trees filtered by user role
- **Smart Pruning**: Parent items without accessible children are hidden
- **Recursive Access**: Children inherit parent permissions

### 📱 **Responsive Behavior**

#### **Desktop Mode (≥1024px)**
- **Full Hierarchy**: All 3 levels visible when expanded
- **Minimized Mode**: Rich tooltips show nested structure information
- **Indentation**: Visual hierarchy with progressive left padding
- **Dual Actions**: Parent items can both expand and navigate (when applicable)

#### **Tablet & Mobile (<1024px)**
- **Touch-Friendly**: Larger touch targets for expand/collapse
- **Auto-Collapse**: Sidebar closes after selecting any menu item
- **Smooth Scrolling**: Native momentum scrolling for long menus

## Menu Structure by Role

### SUPERADMIN (Hierarchical Structure)
```
├── Dashboard
├── System Administration
│   ├── User Management
│   │   ├── User List
│   │   ├── Create User
│   │   └── Role Management
│   ├── Store Management
│   │   ├── Store List
│   │   ├── Create Store
│   │   └── Global Settings
│   ├── System Reports
│   │   ├── Analytics Reports
│   │   ├── Audit Logs
│   │   └── Security Reports
│   └── System Configuration
│       ├── API Keys
│       ├── Notifications
│       └── Support Center
├── Store Operations
│   ├── Store Information
│   ├── Inventory Management
│   │   ├── Inventory Overview
│   │   ├── Stock Adjustments
│   │   └── Low Stock Alerts
│   ├── Product Management
│   │   ├── Product List
│   │   ├── Categories
│   │   └── Add Product
│   └── Staff Management
│       ├── Staff List
│       ├── Scheduling
│       └── Performance
├── Sales & Analytics
│   ├── Sales Overview
│   ├── Financial Reports
│   │   ├── Revenue Reports
│   │   ├── Profit & Loss
│   │   └── Tax Reports
│   └── Customer Analytics
│       ├── Customer Database
│       ├── Loyalty Program
│       └── Customer Insights
├── Point of Sale
│   ├── POS Terminal
│   ├── Transactions
│   │   ├── Transaction History
│   │   └── Daily Sales
│   └── Order Management
└── Settings
```

### OWNER (Filtered Structure)
```
├── Dashboard
├── Store Operations
│   ├── Store Information
│   ├── Inventory Management
│   │   ├── Inventory Overview
│   │   ├── Stock Adjustments
│   │   └── Low Stock Alerts
│   ├── Product Management
│   │   ├── Product List
│   │   ├── Categories
│   │   └── Add Product
│   └── Staff Management
│       ├── Staff List
│       ├── Scheduling
│       └── Performance
├── Sales & Analytics
│   ├── Sales Overview
│   ├── Financial Reports
│   │   ├── Revenue Reports
│   │   ├── Profit & Loss
│   │   └── Tax Reports
│   └── Customer Analytics
│       ├── Customer Database
│       ├── Loyalty Program
│       └── Customer Insights
├── Point of Sale
│   ├── POS Terminal
│   ├── Transactions
│   │   ├── Transaction History
│   │   └── Daily Sales
│   └── Order Management
└── Settings
```

### CASHIER (Simplified Structure)
```
├── Dashboard
├── Point of Sale
│   ├── POS Terminal
│   ├── Transactions
│   │   ├── Transaction History
│   │   └── Daily Sales
│   └── Order Management
└── Settings
```

## Technical Implementation

### File Structure
```
src/
├── components/templates/
│   └── Siderbar.tsx                 # Hierarchical sidebar component
├── utils/
│   └── roleBasedMenu.ts            # Hierarchical menu configuration
└── contexts/
    └── SidebarContext.tsx          # Sidebar state management
```

### Key Interfaces

#### **HierarchicalMenuItem Interface**
```typescript
export interface HierarchicalMenuItem {
  id: string;                       // Unique identifier
  name: string;                     // Display name
  icon: IconDefinition;             // FontAwesome icon
  path?: string;                    // Optional navigation path
  roles: GlobalRole[];              // Allowed user roles
  description?: string;             // Tooltip description
  children?: HierarchicalMenuItem[]; // Nested items
  level: 1 | 2 | 3;                // Nesting level
  parentId?: string;                // Parent item ID
}
```

### Core Functions

#### **1. Menu Filtering**
```typescript
export const getHierarchicalMenuItemsForRole = (userRole: GlobalRole): HierarchicalMenuItem[]
```
- Recursively filters menu items by role
- Removes parent items with no accessible children
- Maintains tree structure integrity

#### **2. State Management**
```typescript
const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
```
- Tracks which menu sections are expanded
- Uses Set for efficient add/remove operations
- Persists state during navigation

#### **3. Recursive Rendering**
```typescript
const renderMenuItem = (item: HierarchicalMenuItem, depth: number = 0)
```
- Recursively renders nested menu items
- Applies appropriate indentation based on depth
- Handles expand/collapse functionality

### Visual Design Elements

#### **Level Indicators**
- **Level 1**: Full size icons (w-4 h-4), bold text
- **Level 2**: Indented with `pl-4`, medium text
- **Level 3**: Double indented with `pl-8`, small text

#### **Interactive Elements**
- **Expand/Collapse Icons**: Chevron right (collapsed) / down (expanded)
- **Direct Navigation**: "View" button for parent items with paths
- **Active State**: Gradient background for current page and ancestors

#### **Animation & Transitions**
- **Expand/Collapse**: `max-h-0` to `max-h-screen` with 300ms ease-in-out
- **Opacity**: Fade in/out animation for smooth visual transitions
- **Icon Rotation**: Chevron icons rotate smoothly during state changes

## Advanced Features

### **1. Smart Tooltips (Minimized Mode)**
```typescript
{/* Enhanced tooltip with hierarchy info */}
<div className="absolute left-full ml-2 px-3 py-2 bg-gray-900 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50 max-w-xs">
  <div className="font-semibold">{item.name}</div>
  {item.description && (
    <div className="text-xs opacity-80 mt-1">{item.description}</div>
  )}
  {hasChildren && (
    <div className="text-xs opacity-60 mt-1">
      {item.children!.length} sub-items
    </div>
  )}
</div>
```

### **2. Dual Action Support**
Parent items can both:
- **Expand/Collapse**: Toggle children visibility
- **Navigate**: Direct navigation with "View" button

### **3. Active State Propagation**
```typescript
const isActiveItem = (item: HierarchicalMenuItem): boolean => {
  if (item.path === pathname) return true;
  if (item.children) {
    return item.children.some(child => isActiveItem(child));
  }
  return false;
};
```

## Accessibility Features

### **Keyboard Navigation**
- **Tab Support**: All interactive elements keyboard accessible
- **Enter/Space**: Activate expand/collapse and navigation
- **Escape**: Close sidebar on mobile

### **Screen Reader Support**
- **ARIA Labels**: Descriptive labels for all actions
- **Role Attributes**: Proper semantic markup
- **Focus Management**: Logical tab order

### **Visual Accessibility**
- **High Contrast**: Clear visual hierarchy
- **Focus Indicators**: Visible focus states
- **Color Independence**: Icons supplement color coding

## Performance Optimizations

### **Efficient Rendering**
```typescript
const hierarchicalMenuItems = useMemo(() => {
  return getHierarchicalMenuItemsForRole(userRole);
}, [userRole]);
```

### **State Management**
- **Set-based Tracking**: O(1) lookup for expanded state
- **Recursive Filtering**: Single-pass tree filtering
- **Memoized Results**: Role-based filtering cached

### **Animation Performance**
- **Transform-based**: Hardware-accelerated animations
- **Minimal Reflows**: Height-based transitions
- **Efficient Selectors**: CSS class-based styling

## Testing Instructions

### **Desktop Testing**
1. **Login as SUPERADMIN** (`admin@biipos.com` / `admin123`)
2. **Test Hierarchy**: Expand "System Administration" → "User Management"
3. **Test Navigation**: Click items with paths, use "View" buttons
4. **Test Minimized**: Minimize sidebar, verify rich tooltips
5. **Test Persistence**: Navigate between pages, verify expanded state

### **Mobile Testing**
1. **Responsive Layout**: Verify touch-friendly sizing
2. **Auto-collapse**: Sidebar closes after menu selection
3. **Scroll Performance**: Test smooth scrolling with long menus

### **Role Testing**
1. **SUPERADMIN**: Should see full 3-level hierarchy
2. **OWNER**: Should see filtered 2-3 level structure
3. **CASHIER**: Should see simplified structure
4. **Access Control**: Verify no unauthorized menu items

## Customization Options

### **Adding New Menu Items**
```typescript
{
  id: 'new-section',
  name: 'New Section',
  icon: faNewIcon,
  roles: ['SUPERADMIN', 'OWNER'],
  description: 'New functionality section',
  level: 1,
  children: [
    {
      id: 'new-feature',
      name: 'New Feature',
      icon: faFeatureIcon,
      path: '/new-feature',
      roles: ['SUPERADMIN', 'OWNER'],
      description: 'New feature page',
      level: 2,
      parentId: 'new-section'
    }
  ]
}
```

### **Custom Styling**
```css
/* Custom indentation levels */
.menu-level-1 { padding-left: 0; }
.menu-level-2 { padding-left: 1rem; }
.menu-level-3 { padding-left: 2rem; }

/* Custom animation timing */
.menu-transition { 
  transition: max-height 300ms ease-in-out, 
              opacity 300ms ease-in-out; 
}
```

## Browser Support

| Feature | Chrome | Firefox | Safari | Edge |
|---------|---------|---------|--------|------|
| Hierarchical Menus | ✅ | ✅ | ✅ | ✅ |
| Smooth Animations | ✅ | ✅ | ✅ | ✅ |
| Touch Interactions | ✅ | ✅ | ✅ | ✅ |
| Scrollbar Styling | ✅ | ⚠️ | ✅ | ✅ |

## Future Enhancements

- **Search Functionality**: Filter menu items by search query
- **Drag & Drop**: Reorder menu items (admin only)
- **Breadcrumbs**: Show navigation path for deep nesting
- **Keyboard Shortcuts**: Quick navigation hotkeys
- **Menu Analytics**: Track most-used menu items
- **Custom Grouping**: User-defined menu organization

## Troubleshooting

### **Common Issues**

**Q: Menu items not expanding**
A: Check if `onClick` handler is properly calling `toggleExpanded(item.id)`

**Q: Role filtering not working**
A: Verify role permissions in `getHierarchicalMenuItemsForRole` function

**Q: Animation performance issues**
A: Ensure `max-height` transitions are used instead of `height: auto`

**Q: Active state not showing**
A: Check `isActiveItem` recursive function for path matching

**Q: Tooltips not appearing in minimized mode**
A: Verify `z-index` values and `pointer-events: none` settings

This hierarchical sidebar implementation provides a scalable, accessible, and performant navigation solution that organizes complex feature sets into logical, manageable groups while maintaining excellent user experience across all devices and user roles.