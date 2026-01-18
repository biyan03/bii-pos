'use client';

import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faPlus,
  faEdit,
  faTrash,
  faBuilding,
  faSearch,
  faMapMarkerAlt,
  faVenusMars,
  faCalendar,
  faReceipt,
  faBan,
} from '@fortawesome/free-solid-svg-icons';
import { toast } from 'react-toastify';
import Header from '@/components/templates/Header';
import Sidebar from '@/components/templates/Siderbar';
import { SidebarProvider } from '@/contexts/SidebarContext';
import { NotificationProvider } from '@/contexts/NotificationContext';
import NoSSR from '@/components/NoSSR';
import {
  getStores,
  createStore,
  updateStore,
  deleteStore,
  StoreInput,
} from '@/app/actions/store';
import { getSubscriptionPlans } from '@/app/actions/subscriptionPlan';
import {
  createSubscription,
  updateSubscription,
  cancelSubscription,
  renewSubscription,
  SubscriptionInput,
  processAutoRenewSubscriptions,
} from '@/app/actions/subscription';

type StoreRow = {
  id: string;
  name: string;
  address: string;
  active: boolean;
  productCount: number;
  userCount: number;
  createdAt: Date;
};

type OwnerFormData = {
  name: string;
  email: string;
  password: string;
  gender: number;
  dob: string;
};

type PlanRow = {
  id: string;
  name: string;
  price: number;
  billingCycle: 'MONTHLY' | 'YEARLY';
  active: boolean;
};
type StoreRowWithSubscription = StoreRow & {
  subscriptionId?: string | null;
  subscriptionPlan?: string | null;
  subscriptionStatus?: 'TRIAL' | 'ACTIVE' | 'EXPIRED' | 'CANCELED' | null;
  subscriptionPrice?: number | null;
  subscriptionBillingCycle?: 'MONTHLY' | 'YEARLY' | null;
  subscriptionAutoRenew?: boolean | null;
  subscriptionStartDate?: Date | null;
  subscriptionEndDate?: Date | null;
};

export default function StoresPage() {
  const [stores, setStores] = useState<StoreRowWithSubscription[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStore, setEditingStore] =
    useState<StoreRowWithSubscription | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState<StoreInput>({
    name: '',
    address: '',
    active: true,
  });

  const [ownerFormData, setOwnerFormData] = useState<OwnerFormData>({
    name: '',
    email: '',
    password: '',
    gender: 1,
    dob: '',
  });
  const [plans, setPlans] = useState<PlanRow[]>([]);
  const [selectedPlanId, setSelectedPlanId] = useState<string>('');

  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);
  const [editingSubscriptionId, setEditingSubscriptionId] =
    useState<string | null>(null);
  const [subscriptionSubmitting, setSubscriptionSubmitting] = useState(false);
  const [subscriptionFormData, setSubscriptionFormData] =
    useState<SubscriptionInput>({
      storeId: '',
      plan: 'BASIC',
      price: 0,
      billingCycle: 'MONTHLY',
      status: 'ACTIVE',
    });

  const loadStores = async () => {
    setLoading(true);
    const result = await getStores();
    if (result.success && result.data) {
      setStores(result.data);
    } else if (result.error) {
      toast.error(result.error);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadStores();
    const loadPlans = async () => {
      const res = await getSubscriptionPlans();
      if (res.success && res.data) {
        const activePlans = (res.data as PlanRow[]).filter((p) => p.active);
        setPlans(activePlans);
      }
    };
    loadPlans();
  }, []);

  const filteredStores = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return stores.filter(
      (s) =>
        s.name.toLowerCase().includes(term) ||
        s.address.toLowerCase().includes(term) ||
        (s.subscriptionPlan ?? '').toLowerCase().includes(term) ||
        (s.subscriptionStatus ?? '').toLowerCase().includes(term)
    );
  }, [stores, searchTerm]);

  const handleOpenModal = (store?: StoreRowWithSubscription) => {
    if (store) {
      setEditingStore(store);
      setFormData({
        name: store.name,
        address: store.address,
        active: store.active,
      });
      setOwnerFormData({
        name: '',
        email: '',
        password: '',
        gender: 1,
        dob: '',
      });
      setSelectedPlanId('');
    } else {
      setEditingStore(null);
      setFormData({
        name: '',
        address: '',
        active: true,
      });
      setOwnerFormData({
        name: '',
        email: '',
        password: '',
        gender: 1,
        dob: '',
      });
      setSelectedPlanId('');
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingStore(null);
    setFormData({ name: '', address: '' });
    setOwnerFormData({
      name: '',
      email: '',
      password: '',
      gender: 1,
      dob: '',
    });
    setSelectedPlanId('');
  };

  const handleOpenSubscriptionModal = (store: StoreRowWithSubscription) => {
    if (store.subscriptionId) {
      setEditingSubscriptionId(store.subscriptionId);
      setSubscriptionFormData({
        storeId: store.id,
        plan: store.subscriptionPlan ?? 'BASIC',
        price: store.subscriptionPrice ?? 0,
        billingCycle: store.subscriptionBillingCycle ?? 'MONTHLY',
        status: store.subscriptionStatus ?? 'ACTIVE',
        autoRenew: store.subscriptionAutoRenew ?? true,
        startDate: store.subscriptionStartDate ?? undefined,
        endDate: store.subscriptionEndDate ?? undefined,
      });
    } else {
      setEditingSubscriptionId(null);
      setSubscriptionFormData({
        storeId: store.id,
        plan: 'BASIC',
        price: 0,
        billingCycle: 'MONTHLY',
        status: 'ACTIVE',
        autoRenew: true,
      });
    }
    setIsSubscriptionModalOpen(true);
  };

  const handleCloseSubscriptionModal = () => {
    setIsSubscriptionModalOpen(false);
    setEditingSubscriptionId(null);
    setSubscriptionFormData({
      storeId: '',
      plan: 'BASIC',
      price: 0,
      billingCycle: 'MONTHLY',
      status: 'ACTIVE',
      autoRenew: true,
    });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      let result;
      if (editingStore) {
        result = await updateStore(editingStore.id, formData);
      } else {
        result = await createStore({
          store: formData,
          owner: {
            name: ownerFormData.name,
            email: ownerFormData.email,
            password: ownerFormData.password,
            gender: ownerFormData.gender,
            dob: new Date(ownerFormData.dob),
          },
          planId: selectedPlanId,
        });
      }

      if (result.success) {
        toast.success(editingStore ? 'Store updated successfully' : 'Store and owner created successfully');
        handleCloseModal();
        loadStores();
      } else {
        toast.error(result.error || 'Operation failed');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      toast.error('An unexpected error occurred');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubscriptionSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubscriptionSubmitting(true);
    try {
      let result;
      if (editingSubscriptionId) {
        result = await updateSubscription(
          editingSubscriptionId,
          subscriptionFormData
        );
      } else {
        result = await createSubscription(subscriptionFormData);
      }
      if (result.success) {
        toast.success(
          editingSubscriptionId ? 'Subscription updated' : 'Subscription created'
        );
        handleCloseSubscriptionModal();
        loadStores();
      } else {
        toast.error(result.error || 'Operation failed');
      }
    } catch (error) {
      console.error(error);
      toast.error('Unexpected error');
    } finally {
      setSubscriptionSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this store?')) {
      const result = await deleteStore(id);
      if (result.success) {
        toast.success('Store deleted successfully');
        loadStores();
      } else {
        toast.error(result.error || 'Failed to delete store');
      }
    }
  };

  const handleCancelSubscription = async (id: string) => {
    if (window.confirm('Cancel this subscription?')) {
      const res = await cancelSubscription(id);
      if (res.success) {
        toast.success('Subscription canceled');
        loadStores();
      } else {
        toast.error(res.error || 'Failed to cancel');
      }
    }
  };

  const handleRenewSubscription = async (id: string) => {
    const res = await renewSubscription(id);
    if (res.success) {
      toast.success('Subscription renewed');
      loadStores();
    } else {
      toast.error(res.error || 'Failed to renew');
    }
  };

  const handleProcessAutoRenew = async () => {
    const res = await processAutoRenewSubscriptions();
    if (res.success) {
      toast.success('Auto renew processed');
      loadStores();
    } else {
      toast.error(res.error || 'Failed to process auto renew');
    }
  };

  return (
    <SidebarProvider>
      <NotificationProvider>
        <div className="flex h-screen bg-gray-50">
          <Sidebar />
          <div className="flex-1 flex flex-col overflow-hidden">
            <Header />
            <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6">
              <NoSSR>
                <div className="mb-6 flex justify-between items-center">
                  <div>
                    <h1 className="text-2xl font-bold text-gray-800">
                      Store & Subscription Management
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                      Kelola store dan status langganan dalam satu tampilan
                    </p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={handleProcessAutoRenew}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
                    >
                      <FontAwesomeIcon icon={faReceipt} />
                      <span>Process Auto Renew</span>
                    </button>
                    <button
                      onClick={() => handleOpenModal()}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
                    >
                      <FontAwesomeIcon icon={faPlus} />
                      <span>Add New Store</span>
                    </button>
                  </div>
                </div>

                <div className="mb-6 bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                  <div className="relative">
                    <FontAwesomeIcon
                      icon={faSearch}
                      className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    />
                    <input
                      type="text"
                      placeholder="Search stores..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="bg-gray-50 border-b border-gray-100">
                          <th className="px-6 py-4 font-semibold text-gray-600 text-sm">
                            Name
                          </th>
                          <th className="px-6 py-4 font-semibold text-gray-600 text-sm">
                            Address
                          </th>
                          <th className="px-6 py-4 font-semibold text-gray-600 text-sm">
                            Plan
                          </th>
                          <th className="px-6 py-4 font-semibold text-gray-600 text-sm">
                            Status
                          </th>
                          <th className="px-6 py-4 font-semibold text-gray-600 text-sm">
                            Cycle
                          </th>
                          <th className="px-6 py-4 font-semibold text-gray-600 text-sm">
                            Period
                          </th>
                          <th className="px-6 py-4 font-semibold text-gray-600 text-sm">
                            Auto Renew
                          </th>
                          <th className="px-6 py-4 font-semibold text-gray-600 text-sm">
                            Products
                          </th>
                          <th className="px-6 py-4 font-semibold text-gray-600 text-sm">
                            Users
                          </th>
                          <th className="px-6 py-4 font-semibold text-gray-600 text-sm">
                            Created At
                          </th>
                          <th className="px-6 py-4 font-semibold text-gray-600 text-sm text-right">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {loading ? (
                          <tr>
                            <td
                              colSpan={11}
                              className="px-6 py-8 text-center text-gray-500"
                            >
                              <div className="flex justify-center items-center space-x-2">
                                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" />
                                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce delay-100" />
                                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce delay-200" />
                              </div>
                            </td>
                          </tr>
                        ) : filteredStores.length === 0 ? (
                          <tr>
                            <td
                              colSpan={11}
                              className="px-6 py-8 text-center text-gray-500"
                            >
                              No stores found
                            </td>
                          </tr>
                        ) : (
                          filteredStores.map((store) => (
                            <tr
                              key={store.id}
                              className="hover:bg-gray-50 transition-colors"
                            >
                              <td className="px-6 py-4">
                                <div className="flex items-center space-x-3">
                                  <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                                    <FontAwesomeIcon
                                      icon={faBuilding}
                                      className="text-sm"
                                    />
                                  </div>
                                  <span className="font-medium text-gray-800">
                                    {store.name}
                                  </span>
                                </div>
                              </td>
                              <td className="px-6 py-4 text-gray-600 text-sm">
                                {store.address || '-'}
                              </td>
                              <td className="px-6 py-4 text-gray-700">
                                {store.subscriptionPlan ?? '-'}
                              </td>
                              <td className="px-6 py-4">
                                {store.subscriptionStatus ? (
                                  <span
                                    className={`px-2 py-1 text-xs font-medium rounded-full ${
                                      store.subscriptionStatus === 'ACTIVE'
                                        ? 'bg-green-100 text-green-800'
                                        : store.subscriptionStatus === 'TRIAL'
                                        ? 'bg-amber-100 text-amber-800'
                                        : store.subscriptionStatus === 'EXPIRED'
                                        ? 'bg-gray-200 text-gray-700'
                                        : 'bg-red-100 text-red-800'
                                    }`}
                                  >
                                    {store.subscriptionStatus}
                                  </span>
                                ) : (
                                  <span className="px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-600">
                                    No Subscription
                                  </span>
                                )}
                              </td>
                              <td className="px-6 py-4 text-gray-700">
                                {store.subscriptionBillingCycle ?? '-'}
                              </td>
                              <td className="px-6 py-4 text-gray-600 text-sm">
                                {store.subscriptionStartDate
                                  ? `${new Date(
                                      store.subscriptionStartDate
                                    ).toLocaleDateString()} - ${
                                      store.subscriptionEndDate
                                        ? new Date(
                                            store.subscriptionEndDate
                                          ).toLocaleDateString()
                                        : '-'
                                    }`
                                  : '-'}
                              </td>
                              <td className="px-6 py-4 text-gray-700">
                                {store.subscriptionAutoRenew === null ||
                                store.subscriptionAutoRenew === undefined
                                  ? '-'
                                  : store.subscriptionAutoRenew
                                  ? 'Yes'
                                  : 'No'}
                              </td>
                              <td className="px-6 py-4">
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                  {store.productCount}
                                </span>
                              </td>
                              <td className="px-6 py-4">
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                                  {store.userCount}
                                </span>
                              </td>
                              <td className="px-6 py-4 text-gray-500 text-sm">
                                {new Date(store.createdAt).toLocaleDateString()}
                              </td>
                              <td className="px-6 py-4 text-right">
                                <div className="flex justify-end space-x-2">
                                  <button
                                    onClick={() => handleOpenModal(store)}
                                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                    title="Edit Store"
                                  >
                                    <FontAwesomeIcon icon={faEdit} />
                                  </button>
                                  <button
                                    onClick={() =>
                                      handleOpenSubscriptionModal(store)
                                    }
                                    className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                                    title={
                                      store.subscriptionId
                                        ? 'Edit Subscription'
                                        : 'Create Subscription'
                                    }
                                  >
                                    <FontAwesomeIcon icon={faReceipt} />
                                  </button>
                                  {store.subscriptionId && (
                                    <>
                                      <button
                                        onClick={() =>
                                          handleRenewSubscription(
                                            store.subscriptionId as string
                                          )
                                        }
                                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                        title="Renew Subscription"
                                      >
                                        <FontAwesomeIcon icon={faPlus} />
                                      </button>
                                      <button
                                        onClick={() =>
                                          handleCancelSubscription(
                                            store.subscriptionId as string
                                          )
                                        }
                                        className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
                                        title="Cancel Subscription"
                                      >
                                        <FontAwesomeIcon icon={faBan} />
                                      </button>
                                    </>
                                  )}
                                  <button
                                    onClick={() => handleDelete(store.id)}
                                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                    title="Delete Store"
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

                {isModalOpen && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden transform transition-all">
                      <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                        <h3 className="text-lg font-bold text-gray-800">
                          {editingStore ? 'Edit Store' : 'New Store'}
                        </h3>
                        <button
                          onClick={handleCloseModal}
                          className="text-gray-400 hover:text-gray-600 transition-colors"
                        >
                          ✕
                        </button>
                      </div>
                      <form onSubmit={handleSubmit} className="p-6 space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Store Name
                          </label>
                          <div className="relative">
                            <FontAwesomeIcon
                              icon={faBuilding}
                              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                            />
                            <input
                              type="text"
                              required
                              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
                              placeholder="e.g. Downtown Branch"
                              value={formData.name}
                              onChange={(e) =>
                                setFormData({ ...formData, name: e.target.value })
                              }
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Address
                          </label>
                          <div className="relative">
                            <FontAwesomeIcon
                              icon={faMapMarkerAlt}
                              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                            />
                            <textarea
                              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
                              placeholder="Store address..."
                              rows={3}
                              value={formData.address || ''}
                              onChange={(e) =>
                                setFormData({ ...formData, address: e.target.value })
                              }
                            />
                          </div>
                        </div>

                        {!editingStore && (
                          <>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Subscription Plan
                              </label>
                              <select
                                required
                                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-700"
                                value={selectedPlanId}
                                onChange={(e) => setSelectedPlanId(e.target.value)}
                              >
                                <option value="">Select a plan...</option>
                                {plans.map((p) => (
                                  <option key={p.id} value={p.id}>
                                    {p.name} - Rp {p.price.toLocaleString('id-ID')} ({p.billingCycle})
                                  </option>
                                ))}
                              </select>
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Owner Name
                              </label>
                              <input
                                type="text"
                                required
                                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
                                placeholder="Owner full name"
                                value={ownerFormData.name}
                                onChange={(e) =>
                                  setOwnerFormData({
                                    ...ownerFormData,
                                    name: e.target.value,
                                  })
                                }
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Owner Email
                              </label>
                              <input
                                type="email"
                                required
                                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
                                placeholder="owner@example.com"
                                value={ownerFormData.email}
                                onChange={(e) =>
                                  setOwnerFormData({
                                    ...ownerFormData,
                                    email: e.target.value,
                                  })
                                }
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Owner Password
                              </label>
                              <input
                                type="password"
                                required
                                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
                                placeholder="Password for owner login"
                                value={ownerFormData.password}
                                onChange={(e) =>
                                  setOwnerFormData({
                                    ...ownerFormData,
                                    password: e.target.value,
                                  })
                                }
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Owner Gender
                              </label>
                              <div className="relative">
                                <FontAwesomeIcon
                                  icon={faVenusMars}
                                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                                />
                                <select
                                  value={ownerFormData.gender}
                                  onChange={(e) =>
                                    setOwnerFormData({
                                      ...ownerFormData,
                                      gender: parseInt(e.target.value, 10),
                                    })
                                  }
                                  className="pl-10 w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700"
                                >
                                  <option value={1}>Male</option>
                                  <option value={2}>Female</option>
                                </select>
                              </div>
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Owner Date of Birth
                              </label>
                              <div className="relative">
                                <FontAwesomeIcon
                                  icon={faCalendar}
                                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                                />
                                <input
                                  type="date"
                                  required
                                  className="pl-10 w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700"
                                  value={ownerFormData.dob}
                                  onChange={(e) =>
                                    setOwnerFormData({
                                      ...ownerFormData,
                                      dob: e.target.value,
                                    })
                                  }
                                />
                              </div>
                            </div>
                          </>
                        )}

                        <div className="pt-4 flex space-x-3">
                          <button
                            type="button"
                            onClick={handleCloseModal}
                            className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium transition-colors"
                          >
                            Cancel
                          </button>
                          {editingStore && (
                            <div className="flex items-center space-x-2 flex-1 justify-start">
                              <span className="text-sm text-gray-700">
                                Store Status
                              </span>
                              <button
                                type="button"
                                className={`px-3 py-1 rounded-full text-xs font-medium ${
                                  formData.active
                                    ? 'bg-green-100 text-green-800'
                                    : 'bg-gray-200 text-gray-700'
                                }`}
                                onClick={() =>
                                  setFormData({
                                    ...formData,
                                    active: !formData.active,
                                  })
                                }
                              >
                                {formData.active ? 'Active' : 'Non Active'}
                              </button>
                            </div>
                          )}
                          <button
                            type="submit"
                            disabled={submitting}
                            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center"
                          >
                            {submitting ? (
                              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            ) : (
                              'Save Store'
                            )}
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                )}

                {isSubscriptionModalOpen && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden transform transition-all">
                      <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                        <h3 className="text-lg font-bold text-gray-800">
                          {editingSubscriptionId
                            ? 'Edit Subscription'
                            : 'New Subscription'}
                        </h3>
                        <button
                          onClick={handleCloseSubscriptionModal}
                          className="text-gray-400 hover:text-gray-600 transition-colors"
                        >
                          ✕
                        </button>
                      </div>
                      <form
                        onSubmit={handleSubscriptionSubmit}
                        className="p-6 space-y-4"
                      >
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Store
                          </label>
                          <select
                            required
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-700"
                            value={subscriptionFormData.storeId}
                            onChange={(e) =>
                              setSubscriptionFormData({
                                ...subscriptionFormData,
                                storeId: e.target.value,
                              })
                            }
                            disabled={!!editingSubscriptionId}
                          >
                            <option value="">Select store...</option>
                            {stores.map((s) => (
                              <option key={s.id} value={s.id}>
                                {s.name}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Plan
                            </label>
                            <select
                              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-700"
                              value={subscriptionFormData.plan}
                              onChange={(e) =>
                                setSubscriptionFormData({
                                  ...subscriptionFormData,
                                  plan: e.target.value,
                                })
                              }
                            >
                              <option value="BASIC">BASIC</option>
                              <option value="PRO">PRO</option>
                              <option value="ENTERPRISE">ENTERPRISE</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Billing Cycle
                            </label>
                            <select
                              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-700"
                              value={subscriptionFormData.billingCycle}
                              onChange={(e) =>
                                setSubscriptionFormData({
                                  ...subscriptionFormData,
                                  billingCycle: e.target
                                    .value as 'MONTHLY' | 'YEARLY',
                                })
                              }
                            >
                              <option value="MONTHLY">MONTHLY</option>
                              <option value="YEARLY">YEARLY</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Price
                          </label>
                          <input
                            type="number"
                            min={0}
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-700"
                            value={subscriptionFormData.price}
                            onChange={(e) =>
                              setSubscriptionFormData({
                                ...subscriptionFormData,
                                price:
                                  parseFloat(e.target.value) || 0,
                              })
                            }
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Status
                          </label>
                          <select
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-700"
                            value={subscriptionFormData.status}
                            onChange={(e) =>
                              setSubscriptionFormData({
                                ...subscriptionFormData,
                                status:
                                  e.target
                                    .value as SubscriptionInput['status'],
                              })
                            }
                          >
                            <option value="TRIAL">TRIAL</option>
                            <option value="ACTIVE">ACTIVE</option>
                            <option value="EXPIRED">EXPIRED</option>
                            <option value="CANCELED">CANCELED</option>
                          </select>
                        </div>

                        <div className="flex items-center space-x-2">
                          <input
                            id="autoRenew"
                            type="checkbox"
                            className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                            checked={subscriptionFormData.autoRenew ?? true}
                            onChange={(e) =>
                              setSubscriptionFormData({
                                ...subscriptionFormData,
                                autoRenew: e.target.checked,
                              })
                            }
                          />
                          <label
                            htmlFor="autoRenew"
                            className="text-sm font-medium text-gray-700"
                          >
                            Auto renew
                          </label>
                        </div>

                        <div className="pt-4 flex space-x-3">
                          <button
                            type="button"
                            onClick={handleCloseSubscriptionModal}
                            className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium transition-colors"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            disabled={subscriptionSubmitting}
                            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center"
                          >
                            {subscriptionSubmitting ? (
                              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            ) : (
                              'Save Subscription'
                            )}
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                )}
              </NoSSR>
            </main>
          </div>
        </div>
      </NotificationProvider>
    </SidebarProvider>
  );
}
