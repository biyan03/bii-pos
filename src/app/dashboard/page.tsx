import Link from 'next/link';
import { getServerSession } from 'next-auth'
import { authOptions } from '../api/auth/[...nextauth]/route'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faChartLine, 
  faDollarSign, 
  faReceipt, 
  faShoppingCart,
  faCube,
  faExclamationTriangle,
  faArrowUp,
  faArrowDown,
  faPlus,
  faFileAlt,
  faClock,
  faStar,
  faArrowRight,
  faCalendarAlt,
  faFilter
} from '@fortawesome/free-solid-svg-icons'
import Header from '@/components/templates/Header'
import Sidebar from '@/components/templates/Siderbar'
import { SidebarProvider } from '@/contexts/SidebarContext'
import { NotificationProvider } from '@/contexts/NotificationContext'
import NoSSR from '@/components/NoSSR'

export default async function DashboardPage() {
 const session = await getServerSession(authOptions);

  if (!session) {
    return <p className="text-center text-red-500 font-medium py-10">Access Denied</p>;
  }

 // Enhanced POS-specific metrics
 const statsData = [
    { 
      title: 'Today\'s Sales', 
      value: '$2,847', 
      change: '+14.3%', 
      trend: 'up',
      icon: faDollarSign, 
      color: 'from-emerald-500 to-green-600',
      bgColor: 'bg-emerald-50 dark:bg-emerald-900/20',
      description: 'vs yesterday'
    },
    { 
      title: 'Transactions', 
      value: '127', 
      change: '+8.7%', 
      trend: 'up',
      icon: faReceipt, 
      color: 'from-blue-500 to-indigo-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      description: 'completed today'
    },
    { 
      title: 'Products Sold', 
      value: '342', 
      change: '+12.1%', 
      trend: 'up',
      icon: faShoppingCart, 
      color: 'from-purple-500 to-violet-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      description: 'items moved'
    },
    { 
      title: 'Low Stock Items', 
      value: '8', 
      change: '+2', 
      trend: 'down',
      icon: faExclamationTriangle, 
      color: 'from-amber-500 to-orange-600',
      bgColor: 'bg-amber-50 dark:bg-amber-900/20',
      description: 'need reorder'
    },
  ];

 // Recent transactions data
 const recentTransactions = [
    { id: '#TXN-001234', customer: 'John Smith', amount: '$45.99', items: 3, time: '2 min ago', status: 'completed' },
    { id: '#TXN-001233', customer: 'Sarah Johnson', amount: '$127.50', items: 7, time: '8 min ago', status: 'completed' },
    { id: '#TXN-001232', customer: 'Mike Wilson', amount: '$23.75', items: 2, time: '15 min ago', status: 'completed' },
    { id: '#TXN-001231', customer: 'Emma Davis', amount: '$89.00', items: 4, time: '22 min ago', status: 'completed' },
    { id: '#TXN-001230', customer: 'Tom Brown', amount: '$156.25', items: 9, time: '35 min ago', status: 'refunded' },
  ];

 // Top products data
 const topProducts = [
    { name: 'Premium Coffee Beans', sales: 45, revenue: '$337.50', trend: '+12%' },
    { name: 'Wireless Headphones', sales: 23, revenue: '$2,875.00', trend: '+8%' },
    { name: 'Organic Green Tea', sales: 67, revenue: '$201.00', trend: '+15%' },
    { name: 'Smartphone Case', sales: 34, revenue: '$680.00', trend: '+5%' },
  ];

 // Inventory alerts
 const inventoryAlerts = [
    { product: 'Coffee Filters', current: 12, minimum: 25, urgency: 'high' },
    { product: 'Paper Cups (Small)', current: 18, minimum: 30, urgency: 'medium' },
    { product: 'Tea Bags - Earl Grey', current: 8, minimum: 20, urgency: 'high' },
  ];

  return (
    <SidebarProvider>
      <NotificationProvider>
        <div className="h-screen bg-white dark:bg-gray-900 flex overflow-hidden">
          {/* Sidebar */}
          <Sidebar />

          {/* Main Content */}
          <main className="flex-1 flex flex-col overflow-hidden min-w-0">
            {/* Header */}
            <NoSSR fallback={
              <header className="bg-white py-4 px-6 flex items-center justify-between dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                <div className="h-8"></div>
              </header>
            }>
              <Header />
            </NoSSR>

          {/* Content Area - Scrollable */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-thin smooth-scroll">
            <div className="p-4 md:p-6">
          {/* Welcome Section with Quick Actions */}
          <div className="mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">Welcome back, {session.user?.email?.split('@')[0] || 'User'}</h2>
                <p className="text-gray-600 mt-2 dark:text-gray-400">Here&apos;s your sales overview for today</p>
              </div>
              
              {/* Quick Action Buttons */}
              <div className="flex space-x-3 mt-4 lg:mt-0">
                <Link
                  href="/pos"
                  className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:shadow-lg hover:scale-105 flex items-center space-x-2"
                >
                  <FontAwesomeIcon icon={faPlus} className="w-4 h-4" />
                  <span>New Sale</span>
                </Link>
                <Link
                  href="/products"
                  className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:shadow-md flex items-center space-x-2"
                >
                  <FontAwesomeIcon icon={faCube} className="w-4 h-4" />
                  <span>Add Product</span>
                </Link>
                <button className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:shadow-md flex items-center space-x-2">
                  <FontAwesomeIcon icon={faFileAlt} className="w-4 h-4" />
                  <span>Reports</span>
                </button>
              </div>
            </div>
          </div>

          {/* Enhanced Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statsData.map((stat, index) => (
              <div key={index} className={`${stat.bgColor} rounded-xl p-6 transition-all duration-300 hover:shadow-lg hover:scale-105 border border-gray-100 dark:border-gray-700`}>
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.title}</p>
                      {stat.trend === 'up' ? (
                        <FontAwesomeIcon icon={faArrowUp} className="w-3 h-3 text-green-500" />
                      ) : (
                        <FontAwesomeIcon icon={faArrowDown} className="w-3 h-3 text-red-500" />
                      )}
                    </div>
                    <p className="text-2xl font-bold text-gray-900 mt-2 dark:text-white">{stat.value}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className={`text-xs font-semibold ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                        {stat.change}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">{stat.description}</span>
                    </div>
                  </div>
                  <div className={`p-3 bg-gradient-to-r ${stat.color} rounded-xl shadow-lg`}>
                    <FontAwesomeIcon icon={stat.icon} className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Sales Chart - Enhanced */}
            <div className="lg:col-span-8 bg-white rounded-2xl shadow-sm p-6 dark:bg-gray-800 dark:shadow-gray-900 transition-all duration-300 hover:shadow-md">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Sales Analytics</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Track your revenue and transaction trends</p>
                </div>
                <div className="flex items-center space-x-2 mt-3 sm:mt-0">
                  <FontAwesomeIcon icon={faCalendarAlt} className="w-4 h-4 text-gray-400" />
                  <select className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-lg transition-all duration-200 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-300 border-0">
                    <option>Today</option>
                    <option>Week</option>
                    <option>Month</option>
                    <option>Quarter</option>
                  </select>
                  <button className="text-xs bg-blue-500 text-white px-3 py-1.5 rounded-lg font-medium transition-all duration-200 hover:bg-blue-600">
                    <FontAwesomeIcon icon={faFilter} className="w-3 h-3 mr-1" />
                    Filter
                  </button>
                </div>
              </div>
              <div className="h-80 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl flex items-center justify-center dark:from-gray-700 dark:to-gray-800 transition-all duration-300 hover:from-blue-100 hover:to-indigo-100 border border-gray-100 dark:border-gray-600">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-300 hover:scale-110 shadow-lg">
                    <FontAwesomeIcon icon={faChartLine} className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-gray-600 font-medium dark:text-gray-300">Interactive Sales Chart</p>
                  <p className="text-sm text-gray-500 mt-1 dark:text-gray-400">Real-time revenue and transaction analytics</p>
                </div>
              </div>
            </div>

            {/* Top Products */}
            <div className="lg:col-span-4 bg-white rounded-2xl shadow-sm p-6 dark:bg-gray-800 dark:shadow-gray-900 transition-all duration-300 hover:shadow-md">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Top Products</h3>
                <FontAwesomeIcon icon={faStar} className="w-5 h-5 text-yellow-500" />
              </div>
              <div className="space-y-4">
                {topProducts.map((product, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-600">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{product.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{product.sales} units sold</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">{product.revenue}</p>
                      <p className="text-xs text-green-600 font-medium">{product.trend}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                href="/products"
                className="w-full mt-4 text-center text-sm text-blue-600 hover:text-blue-700 font-medium py-2 rounded-lg hover:bg-gray-50 transition-all duration-200 dark:text-blue-400 dark:hover:text-blue-300 dark:hover:bg-gray-700 flex items-center justify-center space-x-2"
              >
                <span>View All Products</span>
                <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" />
              </Link>
            </div>
          </div>

          {/* Second Row - Recent Transactions and Inventory Alerts */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
            {/* Recent Transactions */}
            <div className="lg:col-span-8 bg-white rounded-2xl shadow-sm p-6 dark:bg-gray-800 dark:shadow-gray-900 transition-all duration-300 hover:shadow-md">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Transactions</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Latest sales activity</p>
                </div>
                <FontAwesomeIcon icon={faClock} className="w-5 h-5 text-gray-400" />
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider py-3">Transaction</th>
                      <th className="text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider py-3">Customer</th>
                      <th className="text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider py-3">Amount</th>
                      <th className="text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider py-3">Items</th>
                      <th className="text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider py-3">Time</th>
                      <th className="text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {recentTransactions.map((transaction, index) => (
                      <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200">
                        <td className="py-3 text-sm font-medium text-gray-900 dark:text-white">{transaction.id}</td>
                        <td className="py-3 text-sm text-gray-600 dark:text-gray-300">{transaction.customer}</td>
                        <td className="py-3 text-sm font-semibold text-gray-900 dark:text-white">{transaction.amount}</td>
                        <td className="py-3 text-sm text-gray-600 dark:text-gray-300">{transaction.items}</td>
                        <td className="py-3 text-sm text-gray-500 dark:text-gray-400">{transaction.time}</td>
                        <td className="py-3">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            transaction.status === 'completed' 
                              ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' 
                              : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                          }`}>
                            {transaction.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <button className="w-full mt-4 text-center text-sm text-blue-600 hover:text-blue-700 font-medium py-2 rounded-lg hover:bg-gray-50 transition-all duration-200 dark:text-blue-400 dark:hover:text-blue-300 dark:hover:bg-gray-700 flex items-center justify-center space-x-2">
                <span>View All Transactions</span>
                <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" />
              </button>
            </div>

            {/* Inventory Alerts */}
            <div className="lg:col-span-4 bg-white rounded-2xl shadow-sm p-6 dark:bg-gray-800 dark:shadow-gray-900 transition-all duration-300 hover:shadow-md">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Inventory Alerts</h3>
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              </div>
              <div className="space-y-4">
                {inventoryAlerts.map((alert, index) => (
                  <div key={index} className={`p-4 rounded-lg border-l-4 ${
                    alert.urgency === 'high' 
                      ? 'bg-red-50 border-red-500 dark:bg-red-900/20 dark:border-red-400' 
                      : 'bg-yellow-50 border-yellow-500 dark:bg-yellow-900/20 dark:border-yellow-400'
                  } transition-all duration-200 hover:shadow-md`}>
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{alert.product}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          Current: {alert.current} | Minimum: {alert.minimum}
                        </p>
                      </div>
                      <FontAwesomeIcon 
                        icon={faExclamationTriangle} 
                        className={`w-5 h-5 ${
                          alert.urgency === 'high' ? 'text-red-500' : 'text-yellow-500'
                        }`} 
                      />
                    </div>
                    <button className="mt-2 text-xs bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md transition-all duration-200">
                      Reorder
                    </button>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 text-center text-sm text-blue-600 hover:text-blue-700 font-medium py-2 rounded-lg hover:bg-gray-50 transition-all duration-200 dark:text-blue-400 dark:hover:text-blue-300 dark:hover:bg-gray-700 flex items-center justify-center space-x-2">
                <span>Manage Inventory</span>
                <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
        </div>
      </main>
    </div>
    </NotificationProvider>
    </SidebarProvider>
  );
}
