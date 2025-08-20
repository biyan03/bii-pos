import { getServerSession } from 'next-auth'
import { authOptions } from '../api/auth/[...nextauth]/route'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faChartLine, 
  faChartBar, 
  faMoneyBill, 
 faBox, 
  faUsers, 
  faShoppingCart, 
  faCog, 
  faSignOutAlt, 
  faSearch, 
  faBell, 
  faDollarSign, 
  faUser, 
  faReceipt, 
  faPercentage 
} from '@fortawesome/free-solid-svg-icons'

export default async function DashboardPage() {
 const session = await getServerSession(authOptions);

  if (!session) {
    return <p className="text-center text-red-500 font-medium py-10">Access Denied</p>;
  }

  const menuItems = [
    { name: 'Overview', icon: faChartLine },
    { name: 'Analytics', icon: faChartBar },
    { name: 'Finance', icon: faMoneyBill },
    { name: 'Products', icon: faBox },
    { name: 'Customers', icon: faUsers },
    { name: 'Orders', icon: faShoppingCart },
    { name: 'Settings', icon: faCog },
  ];

 const statsData = [
    { title: 'Total Revenue', value: '$12,345', change: '+12.5%', icon: faDollarSign, color: 'from-green-500 to-emerald-500' },
    { title: 'Active Users', value: '1,234', change: '+8.2%', icon: faUser, color: 'from-blue-500 to-cyan-500' },
    { title: 'New Orders', value: '56', change: '+3.1%', icon: faReceipt, color: 'from-purple-50 to-fuchsia-500' },
    { title: 'Conversion', value: '24.8%', change: '+1.7%', icon: faPercentage, color: 'from-amber-50 to-orange-500' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex">
      {/* Sidebar */}
      <nav className="w-64 bg-white shadow-xl rounded-r-2xl p-4 flex flex-col">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
            Bii POS
          </h1>
          <p className="text-xs text-gray-500 mt-1">Point of Sales System</p>
        </div>
        
        <ul className="space-y-2 flex-grow">
          {menuItems.map((item, index) => (
            <li key={index}>
              <a 
                href="#" 
                className={`flex items-center p-3 rounded-xl transition-all duration-200 ${
                  index === 0 
                    ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-md' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <FontAwesomeIcon icon={item.icon} className="w-5 h-5 mr-3" />
                <span className="font-medium">{item.name}</span>
              </a>
            </li>
          ))}
        </ul>
        
        <div className="mt-auto pt-4 border-t border-gray-200">
          <a href="#" className="flex items-center p-3 text-gray-700 hover:bg-gray-100 rounded-xl transition-all duration-200">
            <FontAwesomeIcon icon={faSignOutAlt} className="w-5 h-5 mr-3" />
            <span className="font-medium">Logout</span>
          </a>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm p-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 w-64"
              />
              <FontAwesomeIcon icon={faSearch} className="w-5 h-5 absolute left-3 top-2.5 text-gray-400" />
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button className="p-2 hover:bg-gray-100 rounded-full transition-all duration-200 relative">
              <FontAwesomeIcon icon={faBell} className="w-6 h-6 text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center text-white font-bold">
                {session.user?.email?.[0]?.toUpperCase() || 'U'}
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-medium text-gray-900">{session.user?.email || 'User'}</p>
                <p className="text-xs text-gray-500">Administrator</p>
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-6 overflow-y-auto">
          {/* Welcome Section */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Welcome back, {session.user?.email?.split('@')[0] || 'User'}</h2>
            <p className="text-gray-600 mt-2">Here's what's happening with your account today.</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statsData.map((stat, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-all duration-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                    <p className="text-xs text-green-500 font-medium mt-1">{stat.change}</p>
                  </div>
                  <div className={`p-3 bg-gradient-to-r ${stat.color} rounded-xl`}>
                    <FontAwesomeIcon icon={stat.icon} className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Chart and Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Chart Area */}
            <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Sales Overview</h3>
                <div className="flex space-x-2">
                  <button className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-lg transition-all duration-200">Month</button>
                  <button className="text-xs bg-blue-100 text-blue-700 px-3 py-1.5 rounded-lg font-medium">Quarter</button>
                  <button className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-lg transition-all duration-200">Year</button>
                </div>
              </div>
              <div className="h-80 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FontAwesomeIcon icon={faChartLine} className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-gray-600 font-medium">Sales Chart Visualization</p>
                  <p className="text-sm text-gray-500 mt-1">Interactive chart will be displayed here</p>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Recent Activity</h3>
              <div className="space-y-4">
                {[
                  { action: 'New order received', time: '2 min ago', user: 'John Doe' },
                  { action: 'Product updated', time: '1 hour ago', user: 'Jane Smith' },
                  { action: 'Payment processed', time: '3 hours ago', user: 'Robert Johnson' },
                  { action: 'New customer registered', time: '5 hours ago', user: 'Emily Davis' },
                  { action: 'Inventory low alert', time: '1 day ago', user: 'System' },
                ].map((activity, index) => (
                  <div key={index} className="flex items-start pb-4 last:pb-0 border-b border-gray-100 last:border-0">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center mr-3 flex-shrink-0">
                      <span className="text-xs text-white font-bold">{activity.user[0]}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{activity.action}</p>
                      <p className="text-xs text-gray-500 truncate">{activity.user} • {activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 text-center text-sm text-blue-600 hover:text-blue-700 font-medium py-2 rounded-lg hover:bg-gray-50 transition-all duration-200">
                View all activity
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}