'use client';

import { useState, useEffect } from 'react';
import { getUsers, createUser, updateUser, deleteUser, UserData } from '@/app/actions/user';
import { GlobalRole } from '@/generated/prisma';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faEdit, faTrash, faTimes, faSearch, faUser, faEnvelope, faLock, faCalendar, faVenusMars } from '@fortawesome/free-solid-svg-icons';
import { toast } from 'react-toastify';

import Header from '@/components/templates/Header';
import Sidebar from '@/components/templates/Siderbar';
import { SidebarProvider } from '@/contexts/SidebarContext';
import { NotificationProvider } from '@/contexts/NotificationContext';
import NoSSR from '@/components/NoSSR';

type UserRow = {
    id: string;
    name: string;
    email: string;
    role: GlobalRole;
    gender: number;
    dob: string | Date;
    active: boolean;
};

export default function UsersPage() {
    const [users, setUsers] = useState<UserRow[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<UserRow | null>(null);
    const [searchTerm, setSearchTerm] = useState('');

    const [formData, setFormData] = useState<UserData>({
        name: '',
        email: '',
        password: '',
        role: 'CASHIER',
        gender: 1, // 1: Male, 2: Female
        dob: new Date(),
        active: true,
    });

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        setLoading(true);
        const result = await getUsers();
        if (result.success) {
            setUsers(result.data || []);
        } else {
            toast.error(result.error);
        }
        setLoading(false);
    };

    const handleOpenModal = (user?: UserRow) => {
        if (user) {
            setEditingUser(user);
            setFormData({
                name: user.name,
                email: user.email,
                password: '', // Don't populate password
                role: user.role,
                gender: user.gender,
                dob: new Date(user.dob),
                active: user.active,
            });
        } else {
            setEditingUser(null);
            setFormData({
                name: '',
                email: '',
                password: '',
                role: 'CASHIER',
                gender: 1,
                dob: new Date(),
                active: true,
            });
        }
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingUser(null);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            console.log('Form data being submitted:', formData);

            let result;
            if (editingUser) {
                result = await updateUser(editingUser.id, formData);
            } else {
                result = await createUser(formData);
            }

            if (result.success) {
                toast.success(editingUser ? 'User updated successfully' : 'User created successfully');
                handleCloseModal();
                fetchUsers();
            } else {
                toast.error(result.error);
            }
        } catch (error) {
            console.error('Submit error:', error);
            toast.error('An error occurred');
        }
    };

    const handleDelete = async (id: string) => {
        if (confirm('Are you sure you want to delete this user?')) {
            const result = await deleteUser(id);
            if (result.success) {
                toast.success('User deleted successfully');
                fetchUsers();
            } else {
                toast.error(result.error);
            }
        }
    };

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <SidebarProvider>
            <NotificationProvider>
                <div className="h-screen bg-white dark:bg-gray-900 flex overflow-hidden">
                    <Sidebar />
                    <main className="flex-1 flex flex-col overflow-hidden min-w-0">
                        <NoSSR fallback={
                            <header className="bg-white py-4 px-6 flex items-center justify-between dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                                <div className="h-8"></div>
                            </header>
                        }>
                            <Header />
                        </NoSSR>
                        <div className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-thin smooth-scroll">
                            <div className="p-6">
                                <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
                                    <div>
                                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">User Management</h1>
                                        <p className="text-gray-600 dark:text-gray-400">Manage system users and their roles</p>
                                    </div>

                                    <div className="flex flex-col sm:flex-row gap-3">
                                        <div className="relative">
                                            <input
                                                type="text"
                                                placeholder="Search users..."
                                                value={searchTerm}
                                                onChange={(e) => setSearchTerm(e.target.value)}
                                                className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white w-full sm:w-64"
                                            />
                                            <FontAwesomeIcon icon={faSearch} className="absolute left-3 top-3 text-gray-400" />
                                        </div>

                                        <button
                                            onClick={() => handleOpenModal()}
                                            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2 transition-colors"
                                        >
                                            <FontAwesomeIcon icon={faPlus} />
                                            Add User
                                        </button>
                                    </div>
                                </div>

                                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden border border-gray-200 dark:border-gray-700">
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left">
                                            <thead className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
                                                <tr>
                                                    <th className="px-6 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Name</th>
                                                    <th className="px-6 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Email</th>
                                                    <th className="px-6 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Role</th>
                                                    <th className="px-6 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                                                    <th className="px-6 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Gender</th>
                                                    <th className="px-6 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                                                {loading ? (
                                                    <tr>
                                                        <td colSpan={5} className="px-6 py-4 text-center text-gray-500 dark:text-gray-400">
                                                            Loading users...
                                                        </td>
                                                    </tr>
                                                ) : filteredUsers.length === 0 ? (
                                                    <tr>
                                                        <td colSpan={5} className="px-6 py-4 text-center text-gray-500 dark:text-gray-400">
                                                            No users found
                                                        </td>
                                                    </tr>
                                                ) : (
                                                    filteredUsers.map((user) => (
                                                        <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                                            <td className="px-6 py-4 whitespace-nowrap">
                                                                <div className="flex items-center">
                                                                    <div className="h-8 w-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold mr-3">
                                                                        {user.name.charAt(0).toUpperCase()}
                                                                    </div>
                                                                    <div className="text-sm font-medium text-gray-900 dark:text-white">{user.name}</div>
                                                                </div>
                                                            </td>
                                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                                                                {user.email}
                                                            </td>
                                                            <td className="px-6 py-4 whitespace-nowrap">
                                                                <span className={`px-2 py-1 text-xs font-medium rounded-full ${user.role === 'SUPERADMIN' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400' :
                                                                    user.role === 'OWNER' ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400' :
                                                                        user.role === 'SUPPORT' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' :
                                                                            'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                                                                    }`}>
                                                                    {user.role}
                                                                </span>
                                                            </td>
                                                            <td className="px-6 py-4 whitespace-nowrap">
                                                                <span className={`px-2 py-1 text-xs font-medium rounded-full ${user.active ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'}`}>
                                                                    {user.active ? 'Active' : 'Inactive'}
                                                                </span>
                                                            </td>
                                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                                                                {user.gender === 1 ? 'Male' : 'Female'}
                                                            </td>
                                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                                <div className="flex space-x-3">
                                                                    <button
                                                                        onClick={() => handleOpenModal(user)}
                                                                        className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                                                                        title="Edit"
                                                                    >
                                                                        <FontAwesomeIcon icon={faEdit} />
                                                                    </button>
                                                                    <button
                                                                        onClick={() => handleDelete(user.id)}
                                                                        className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                                                                        title="Delete"
                                                                    >
                                                                        <FontAwesomeIcon icon={faTrash} />
                                                                    </button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>

                                {/* Modal */}
                                {isModalOpen && (
                                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm p-4">
                                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl w-full max-w-md transform transition-all">
                                            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
                                                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                                                    {editingUser ? 'Edit User' : 'Add New User'}
                                                </h2>
                                                <button
                                                    onClick={handleCloseModal}
                                                    className="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300 transition-colors"
                                                >
                                                    <FontAwesomeIcon icon={faTimes} className="w-5 h-5" />
                                                </button>
                                            </div>

                                            <form onSubmit={handleSubmit} className="p-6 space-y-4">
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Name</label>
                                                    <div className="relative">
                                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                            <FontAwesomeIcon icon={faUser} className="text-gray-400" />
                                                        </div>
                                                        <input
                                                            type="text"
                                                            required
                                                            value={formData.name}
                                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                            className="pl-10 w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                                            placeholder="John Doe"
                                                        />
                                                    </div>
                                                </div>

                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                                                    <div className="relative">
                                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                            <FontAwesomeIcon icon={faEnvelope} className="text-gray-400" />
                                                        </div>
                                                        <input
                                                            type="email"
                                                            required
                                                            value={formData.email}
                                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                            className="pl-10 w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                                            placeholder="john@example.com"
                                                        />
                                                    </div>
                                                </div>

                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                                        Password {editingUser && <span className="text-xs font-normal text-gray-500">(Leave blank to keep current)</span>}
                                                    </label>
                                                    <div className="relative">
                                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                            <FontAwesomeIcon icon={faLock} className="text-gray-400" />
                                                        </div>
                                                        <input
                                                            type="password"
                                                            required={!editingUser}
                                                            value={formData.password}
                                                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                                            className="pl-10 w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                                            placeholder="••••••••"
                                                        />
                                                    </div>
                                                </div>

                                                <div className="grid grid-cols-2 gap-4">
                                                    <div>
                                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Role</label>
                                                        <select
                                                            value={formData.role}
                                                            onChange={(e) => setFormData({ ...formData, role: e.target.value as GlobalRole })}
                                                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                                        >
                                                            {Object.values(GlobalRole).map((role) => (
                                                                <option key={role} value={role}>{role}</option>
                                                            ))}
                                                        </select>
                                                    </div>

                                                    <div>
                                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Gender</label>
                                                        <div className="relative">
                                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                                <FontAwesomeIcon icon={faVenusMars} className="text-gray-400" />
                                                            </div>
                                                            <select
                                                                value={formData.gender}
                                                                onChange={(e) => setFormData({ ...formData, gender: parseInt(e.target.value) })}
                                                                className="pl-10 w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                                            >
                                                                <option value={1}>Male</option>
                                                                <option value={2}>Female</option>
                                                            </select>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Status</label>
                                                    <div className="flex items-center mt-2">
                                                        <label className="relative inline-flex items-center cursor-pointer">
                                                            <input
                                                                type="checkbox"
                                                                checked={formData.active ?? true}
                                                                onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                                                                className="sr-only peer"
                                                            />
                                                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                                                            <span className="ml-3 text-sm font-medium text-gray-900 dark:text-gray-300">
                                                                {formData.active ? 'Active' : 'Inactive'}
                                                            </span>
                                                        </label>
                                                    </div>
                                                </div>

                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Date of Birth</label>
                                                    <div className="relative">
                                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                            <FontAwesomeIcon icon={faCalendar} className="text-gray-400" />
                                                        </div>
                                                        <input
                                                            type="date"
                                                            required
                                                            value={formData.dob ? new Date(formData.dob).toISOString().split('T')[0] : ''}
                                                            onChange={(e) => setFormData({ ...formData, dob: new Date(e.target.value) })}
                                                            className="pl-10 w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                                        />
                                                    </div>
                                                </div>

                                                <div className="flex justify-end gap-3 mt-6">
                                                    <button
                                                        type="button"
                                                        onClick={handleCloseModal}
                                                        className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors"
                                                    >
                                                        Cancel
                                                    </button>
                                                    <button
                                                        type="submit"
                                                        className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                                                    >
                                                        {editingUser ? 'Save Changes' : 'Create User'}
                                                    </button>
                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </main>
                </div>
            </NotificationProvider>
        </SidebarProvider>
    );
}
