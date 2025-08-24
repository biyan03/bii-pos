import { getServerSession } from 'next-auth'
import { authOptions } from '../api/auth/[...nextauth]/route'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faStore,
  faMapMarkerAlt,
  faClock,
  faPhone,
  faEnvelope,
  faUsers,
  faDollarSign,
  faBoxOpen,
  faChartLine,
  faEdit,
  faCog,
  faPlus,
  faCamera,
  faStar,
  faCalendarAlt,
  faArrowRight
} from '@fortawesome/free-solid-svg-icons'
import Header from '@/components/templates/Header'
import Sidebar from '@/components/templates/Siderbar'
import { SidebarProvider } from '@/contexts/SidebarContext'
import { NotificationProvider } from '@/contexts/NotificationContext'
import NoSSR from '@/components/NoSSR'

export default async function StorePage() {
    const session = await getServerSession(authOptions);
    if (!session) {
        return <p className="text-center text-red-500 font-medium py-10">Access Denied</p>;
    }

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
                                {/* Store Header */}
                                <div className="mb-8">
                                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                                        <div>
                                            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white flex items-center">
                                                <FontAwesomeIcon icon={faStore} className="w-8 h-8 text-blue-500 mr-3" />
                                                Store Management
                                            </h1>
                                            <p className="text-gray-600 mt-2 dark:text-gray-400">Manage your store information, settings, and operations</p>
                                        </div>
                                        
                                        {/* Quick Action Buttons */}
                                        <div className="flex space-x-3 mt-4 lg:mt-0">
                                            <button className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:shadow-lg hover:scale-105 flex items-center space-x-2">
                                                <FontAwesomeIcon icon={faEdit} className="w-4 h-4" />
                                                <span>Edit Store</span>
                                            </button>
                                            <button className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:shadow-md flex items-center space-x-2">
                                                <FontAwesomeIcon icon={faCog} className="w-4 h-4" />
                                                <span>Settings</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Store Information Card */}
                                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-6 mb-6 border border-gray-100 dark:border-gray-700">
                                    <div className="flex flex-col lg:flex-row lg:items-start lg:space-x-6">
                                        {/* Store Image */}
                                        <div className="flex-shrink-0 mb-4 lg:mb-0">
                                            <div className="w-32 h-32 bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-gray-700 dark:to-gray-600 rounded-xl flex items-center justify-center border border-gray-200 dark:border-gray-600 relative group cursor-pointer">
                                                <FontAwesomeIcon icon={faStore} className="w-16 h-16 text-blue-500 dark:text-blue-400" />
                                                <div className="absolute inset-0 bg-black/40 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                                                    <FontAwesomeIcon icon={faCamera} className="w-6 h-6 text-white" />
                                                </div>
                                            </div>
                                        </div>

                                        {/* Store Details */}
                                        <div className="flex-1">
                                            <div className="flex items-center justify-between mb-4">
                                                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Default Store</h2>
                                                <div className="flex items-center space-x-1">
                                                    <FontAwesomeIcon icon={faStar} className="w-4 h-4 text-yellow-500" />
                                                    <FontAwesomeIcon icon={faStar} className="w-4 h-4 text-yellow-500" />
                                                    <FontAwesomeIcon icon={faStar} className="w-4 h-4 text-yellow-500" />
                                                    <FontAwesomeIcon icon={faStar} className="w-4 h-4 text-yellow-500" />
                                                    <FontAwesomeIcon icon={faStar} className="w-4 h-4 text-gray-300 dark:text-gray-600" />
                                                    <span className="text-sm text-gray-600 dark:text-gray-400 ml-2">4.0</span>
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                                <div className="flex items-center text-gray-600 dark:text-gray-400">
                                                    <FontAwesomeIcon icon={faMapMarkerAlt} className="w-4 h-4 mr-2 text-red-500" />
                                                    Jakarta, Indonesia
                                                </div>
                                                <div className="flex items-center text-gray-600 dark:text-gray-400">
                                                    <FontAwesomeIcon icon={faPhone} className="w-4 h-4 mr-2 text-green-500" />
                                                    +62 21 1234 5678
                                                </div>
                                                <div className="flex items-center text-gray-600 dark:text-gray-400">
                                                    <FontAwesomeIcon icon={faEnvelope} className="w-4 h-4 mr-2 text-blue-500" />
                                                    contact@defaultstore.com
                                                </div>
                                                <div className="flex items-center text-gray-600 dark:text-gray-400">
                                                    <FontAwesomeIcon icon={faClock} className="w-4 h-4 mr-2 text-orange-500" />
                                                    Open: 09:00 - 21:00
                                                </div>
                                            </div>

                                            <div className="mt-4 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                                                <p className="text-sm text-green-700 dark:text-green-400 font-medium">🟢 Store Status: Active</p>
                                                <p className="text-xs text-green-600 dark:text-green-500 mt-1">Last updated: 2 hours ago</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Store Statistics */}
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                                    {/* Total Sales */}
                                    <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white">
                                        <div className="flex items-center justify-between mb-4">
                                            <FontAwesomeIcon icon={faDollarSign} className="w-8 h-8" />
                                            <div className="text-right">
                                                <p className="text-xs opacity-80">This Month</p>
                                            </div>
                                        </div>
                                        <h3 className="text-2xl font-bold mb-1">$24,563</h3>
                                        <p className="text-xs opacity-80">Total Sales</p>
                                        <div className="flex items-center mt-2">
                                            <span className="text-xs bg-white/20 px-2 py-1 rounded-full">+12.5%</span>
                                        </div>
                                    </div>

                                    {/* Total Customers */}
                                    <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white">
                                        <div className="flex items-center justify-between mb-4">
                                            <FontAwesomeIcon icon={faUsers} className="w-8 h-8" />
                                            <div className="text-right">
                                                <p className="text-xs opacity-80">Active</p>
                                            </div>
                                        </div>
                                        <h3 className="text-2xl font-bold mb-1">1,247</h3>
                                        <p className="text-xs opacity-80">Customers</p>
                                        <div className="flex items-center mt-2">
                                            <span className="text-xs bg-white/20 px-2 py-1 rounded-full">+8.3%</span>
                                        </div>
                                    </div>

                                    {/* Total Products */}
                                    <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white">
                                        <div className="flex items-center justify-between mb-4">
                                            <FontAwesomeIcon icon={faBoxOpen} className="w-8 h-8" />
                                            <div className="text-right">
                                                <p className="text-xs opacity-80">In Stock</p>
                                            </div>
                                        </div>
                                        <h3 className="text-2xl font-bold mb-1">456</h3>
                                        <p className="text-xs opacity-80">Products</p>
                                        <div className="flex items-center mt-2">
                                            <span className="text-xs bg-white/20 px-2 py-1 rounded-full">+15</span>
                                        </div>
                                    </div>

                                    {/* Performance Score */}
                                    <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white">
                                        <div className="flex items-center justify-between mb-4">
                                            <FontAwesomeIcon icon={faChartLine} className="w-8 h-8" />
                                            <div className="text-right">
                                                <p className="text-xs opacity-80">Score</p>
                                            </div>
                                        </div>
                                        <h3 className="text-2xl font-bold mb-1">92%</h3>
                                        <p className="text-xs opacity-80">Performance</p>
                                        <div className="flex items-center mt-2">
                                            <span className="text-xs bg-white/20 px-2 py-1 rounded-full">Excellent</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Quick Actions & Store Management */}
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                                    {/* Quick Actions */}
                                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
                                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                                            <FontAwesomeIcon icon={faPlus} className="w-5 h-5 text-blue-500 mr-2" />
                                            Quick Actions
                                        </h3>
                                        <div className="grid grid-cols-1 gap-3">
                                            <button className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-all duration-200">
                                                <div className="flex items-center">
                                                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mr-3">
                                                        <FontAwesomeIcon icon={faBoxOpen} className="w-5 h-5 text-blue-500" />
                                                    </div>
                                                    <div className="text-left">
                                                        <p className="text-sm font-medium text-gray-900 dark:text-white">Add New Product</p>
                                                        <p className="text-xs text-gray-500 dark:text-gray-400">Add inventory items</p>
                                                    </div>
                                                </div>
                                                <FontAwesomeIcon icon={faArrowRight} className="w-4 h-4 text-gray-400" />
                                            </button>

                                            <button className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-all duration-200">
                                                <div className="flex items-center">
                                                    <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center mr-3">
                                                        <FontAwesomeIcon icon={faUsers} className="w-5 h-5 text-green-500" />
                                                    </div>
                                                    <div className="text-left">
                                                        <p className="text-sm font-medium text-gray-900 dark:text-white">Manage Staff</p>
                                                        <p className="text-xs text-gray-500 dark:text-gray-400">Add or edit employees</p>
                                                    </div>
                                                </div>
                                                <FontAwesomeIcon icon={faArrowRight} className="w-4 h-4 text-gray-400" />
                                            </button>

                                            <button className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-all duration-200">
                                                <div className="flex items-center">
                                                    <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mr-3">
                                                        <FontAwesomeIcon icon={faCalendarAlt} className="w-5 h-5 text-purple-500" />
                                                    </div>
                                                    <div className="text-left">
                                                        <p className="text-sm font-medium text-gray-900 dark:text-white">Set Store Hours</p>
                                                        <p className="text-xs text-gray-500 dark:text-gray-400">Update operating hours</p>
                                                    </div>
                                                </div>
                                                <FontAwesomeIcon icon={faArrowRight} className="w-4 h-4 text-gray-400" />
                                            </button>
                                        </div>
                                    </div>

                                    {/* Recent Activities */}
                                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
                                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                                            <FontAwesomeIcon icon={faClock} className="w-5 h-5 text-orange-500 mr-2" />
                                            Recent Activities
                                        </h3>
                                        <div className="space-y-4">
                                            <div className="flex items-start space-x-3">
                                                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                                                <div className="flex-1">
                                                    <p className="text-sm text-gray-900 dark:text-white">Store information updated</p>
                                                    <p className="text-xs text-gray-500 dark:text-gray-400">2 hours ago</p>
                                                </div>
                                            </div>
                                            <div className="flex items-start space-x-3">
                                                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                                                <div className="flex-1">
                                                    <p className="text-sm text-gray-900 dark:text-white">New product added: Premium Coffee</p>
                                                    <p className="text-xs text-gray-500 dark:text-gray-400">5 hours ago</p>
                                                </div>
                                            </div>
                                            <div className="flex items-start space-x-3">
                                                <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                                                <div className="flex-1">
                                                    <p className="text-sm text-gray-900 dark:text-white">Staff member John added</p>
                                                    <p className="text-xs text-gray-500 dark:text-gray-400">1 day ago</p>
                                                </div>
                                            </div>
                                            <div className="flex items-start space-x-3">
                                                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                                                <div className="flex-1">
                                                    <p className="text-sm text-gray-900 dark:text-white">Operating hours updated</p>
                                                    <p className="text-xs text-gray-500 dark:text-gray-400">2 days ago</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </main>
                </div>
            </NotificationProvider>
        </SidebarProvider>
    );
};
