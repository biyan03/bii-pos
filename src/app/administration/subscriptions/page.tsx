'use client';

import { useEffect, useMemo, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faPlus,
  faEdit,
  faTrash,
  faReceipt,
  faSearch,
  faStore,
} from '@fortawesome/free-solid-svg-icons';
import { toast } from 'react-toastify';
import Header from '@/components/templates/Header';
import Sidebar from '@/components/templates/Siderbar';
import { SidebarProvider } from '@/contexts/SidebarContext';
import { NotificationProvider } from '@/contexts/NotificationContext';
import NoSSR from '@/components/NoSSR';
import {
  getSubscriptions,
  createSubscription,
  updateSubscription,
  cancelSubscription,
  renewSubscription,
  SubscriptionInput,
  processAutoRenewSubscriptions,
} from '@/app/actions/subscription';
import { getStores } from '@/app/actions/store';

type SubscriptionRow = {
  id: string;
  storeId: string;
  storeName: string;
  plan: string;
  status: 'TRIAL' | 'ACTIVE' | 'EXPIRED' | 'CANCELED';
  price: number;
  billingCycle: 'MONTHLY' | 'YEARLY';
  autoRenew: boolean;
  startDate: Date;
  endDate?: Date;
  createdAt: Date;
};

type StoreOption = {
  id: string;
  name: string;
};

export default function SubscriptionsPage() {
  const [subscriptions, setSubscriptions] = useState<SubscriptionRow[]>([]);
  const [stores, setStores] = useState<StoreOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSub, setEditingSub] = useState<SubscriptionRow | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState<SubscriptionInput>({
    storeId: '',
    plan: 'BASIC',
    price: 0,
    billingCycle: 'MONTHLY',
    status: 'ACTIVE',
  });

  const loadData = async () => {
    setLoading(true);
    const [subsRes, storesRes] = await Promise.all([
      getSubscriptions(),
      getStores(),
    ]);
    if (subsRes.success && subsRes.data) {
      setSubscriptions(subsRes.data as SubscriptionRow[]);
    } else if (subsRes.error) {
      toast.error(subsRes.error);
    }
    if (storesRes.success && storesRes.data) {
      setStores(
        (storesRes.data as { id: string; name: string }[]).map((s) => ({
          id: s.id,
          name: s.name,
        }))
      );
    }
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const filtered = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return subscriptions.filter(
      (s) =>
        s.storeName.toLowerCase().includes(term) ||
        s.plan.toLowerCase().includes(term) ||
        s.status.toLowerCase().includes(term)
    );
  }, [subscriptions, searchTerm]);

  const handleOpenModal = (sub?: SubscriptionRow) => {
      if (sub) {
        setEditingSub(sub);
        setFormData({
          storeId: sub.storeId,
          plan: sub.plan,
          price: sub.price,
          billingCycle: sub.billingCycle,
          status: sub.status,
          autoRenew: sub.autoRenew,
          startDate: sub.startDate,
          endDate: sub.endDate,
        });
    } else {
      setEditingSub(null);
      setFormData({
        storeId: '',
        plan: 'BASIC',
        price: 0,
        billingCycle: 'MONTHLY',
        status: 'ACTIVE',
        autoRenew: true,
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingSub(null);
    setFormData({
      storeId: '',
      plan: 'BASIC',
      price: 0,
      billingCycle: 'MONTHLY',
      status: 'ACTIVE',
      autoRenew: true,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      let result;
      if (editingSub) {
        result = await updateSubscription(editingSub.id, formData);
      } else {
        result = await createSubscription(formData);
      }
      if (result.success) {
        toast.success(editingSub ? 'Subscription updated' : 'Subscription created');
        handleCloseModal();
        loadData();
      } else {
        toast.error(result.error || 'Operation failed');
      }
    } catch (error) {
      console.error(error);
      toast.error('Unexpected error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = async (id: string) => {
    if (window.confirm('Cancel this subscription?')) {
      const res = await cancelSubscription(id);
      if (res.success) {
        toast.success('Subscription canceled');
        loadData();
      } else {
        toast.error(res.error || 'Failed to cancel');
      }
    }
  };

  const handleRenew = async (id: string) => {
    const res = await renewSubscription(id);
    if (res.success) {
      toast.success('Subscription renewed');
      loadData();
    } else {
      toast.error(res.error || 'Failed to renew');
    }
  };

  const handleProcessAutoRenew = async () => {
    const res = await processAutoRenewSubscriptions();
    if (res.success) {
      toast.success('Auto renew processed');
      loadData();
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
                      Subscription Management
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                      Kelola langganan untuk setiap store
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
                      <span>New Subscription</span>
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
                      placeholder="Search by store, plan, status..."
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
                          <th className="px-6 py-4 font-semibold text-gray-600 text-sm">Store</th>
                          <th className="px-6 py-4 font-semibold text-gray-600 text-sm">Plan</th>
                          <th className="px-6 py-4 font-semibold text-gray-600 text-sm">Status</th>
                          <th className="px-6 py-4 font-semibold text-gray-600 text-sm">Price</th>
                          <th className="px-6 py-4 font-semibold text-gray-600 text-sm">Cycle</th>
                          <th className="px-6 py-4 font-semibold text-gray-600 text-sm">Auto Renew</th>
                          <th className="px-6 py-4 font-semibold text-gray-600 text-sm">Period</th>
                          <th className="px-6 py-4 font-semibold text-gray-600 text-sm text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {loading ? (
                          <tr>
                            <td colSpan={8} className="px-6 py-8 text-center text-gray-500">
                              Loading...
                            </td>
                          </tr>
                        ) : filtered.length === 0 ? (
                          <tr>
                            <td colSpan={8} className="px-6 py-8 text-center text-gray-500">
                              No subscriptions found
                            </td>
                          </tr>
                        ) : (
                          filtered.map((s) => (
                            <tr key={s.id} className="hover:bg-gray-50 transition-colors">
                              <td className="px-6 py-4">
                                <div className="flex items-center space-x-3">
                                  <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center">
                                    <FontAwesomeIcon icon={faStore} className="text-sm" />
                                  </div>
                                  <span className="font-medium text-gray-800">{s.storeName}</span>
                                </div>
                              </td>
                              <td className="px-6 py-4 text-gray-700">{s.plan}</td>
                              <td className="px-6 py-4">
                                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                                  s.status === 'ACTIVE' ? 'bg-green-100 text-green-800' :
                                  s.status === 'TRIAL' ? 'bg-amber-100 text-amber-800' :
                                  s.status === 'EXPIRED' ? 'bg-gray-200 text-gray-700' :
                                  'bg-red-100 text-red-800'
                                }`}>
                                  {s.status}
                                </span>
                              </td>
                              <td className="px-6 py-4 text-gray-700">
                                Rp {s.price.toLocaleString('id-ID')}
                              </td>
                              <td className="px-6 py-4 text-gray-700">{s.billingCycle}</td>
                              <td className="px-6 py-4 text-gray-700">
                                {s.autoRenew ? 'Yes' : 'No'}
                              </td>
                              <td className="px-6 py-4 text-gray-600 text-sm">
                                {new Date(s.startDate).toLocaleDateString()} - {s.endDate ? new Date(s.endDate).toLocaleDateString() : '-'}
                              </td>
                              <td className="px-6 py-4 text-right">
                                <div className="flex justify-end space-x-2">
                                  <button
                                    onClick={() => handleOpenModal(s)}
                                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                    title="Edit"
                                  >
                                    <FontAwesomeIcon icon={faEdit} />
                                  </button>
                                  <button
                                    onClick={() => handleRenew(s.id)}
                                    className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                                    title="Renew"
                                  >
                                    <FontAwesomeIcon icon={faReceipt} />
                                  </button>
                                  <button
                                    onClick={() => handleCancel(s.id)}
                                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                    title="Cancel"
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
                          {editingSub ? 'Edit Subscription' : 'New Subscription'}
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
                          <label className="block text-sm font-medium text-gray-700 mb-1">Store</label>
                          <select
                            required
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-700"
                            value={formData.storeId}
                            onChange={(e) => setFormData({ ...formData, storeId: e.target.value })}
                            disabled={!!editingSub}
                          >
                            <option value="">Select store...</option>
                            {stores.map((s) => (
                              <option key={s.id} value={s.id}>{s.name}</option>
                            ))}
                          </select>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Plan</label>
                            <select
                              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-700"
                              value={formData.plan}
                              onChange={(e) => setFormData({ ...formData, plan: e.target.value })}
                            >
                              <option value="BASIC">BASIC</option>
                              <option value="PRO">PRO</option>
                              <option value="ENTERPRISE">ENTERPRISE</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Billing Cycle</label>
                            <select
                              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-700"
                              value={formData.billingCycle}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  billingCycle: e.target.value as 'MONTHLY' | 'YEARLY',
                                })
                              }
                            >
                              <option value="MONTHLY">MONTHLY</option>
                              <option value="YEARLY">YEARLY</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                          <input
                            type="number"
                            min={0}
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-700"
                            value={formData.price}
                            onChange={(e) =>
                              setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })
                            }
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                          <select
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-700"
                            value={formData.status}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                status: e.target.value as SubscriptionInput['status'],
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
                            checked={formData.autoRenew ?? true}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                autoRenew: e.target.checked,
                              })
                            }
                          />
                          <label htmlFor="autoRenew" className="text-sm font-medium text-gray-700">
                            Auto renew
                          </label>
                        </div>

                        <div className="pt-4 flex space-x-3">
                          <button
                            type="button"
                            onClick={handleCloseModal}
                            className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium transition-colors"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            disabled={submitting}
                            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center"
                          >
                            {submitting ? (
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
