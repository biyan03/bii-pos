'use client';

import { useEffect, useMemo, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faPlus,
  faEdit,
  faTrash,
  faTags,
  faSearch,
} from '@fortawesome/free-solid-svg-icons';
import { toast } from 'react-toastify';
import Header from '@/components/templates/Header';
import Sidebar from '@/components/templates/Siderbar';
import { SidebarProvider } from '@/contexts/SidebarContext';
import { NotificationProvider } from '@/contexts/NotificationContext';
import NoSSR from '@/components/NoSSR';
import {
  getSubscriptionPlans,
  createSubscriptionPlan,
  updateSubscriptionPlan,
  deleteSubscriptionPlan,
  SubscriptionPlanInput,
} from '@/app/actions/subscriptionPlan';

type PlanRow = {
  id: string;
  code: string;
  name: string;
  description?: string;
  price: number;
  billingCycle: 'MONTHLY' | 'YEARLY';
  active: boolean;
  createdAt: Date;
  maxUsers?: number | null;
};

export default function SubscriptionPlansPage() {
  const [plans, setPlans] = useState<PlanRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState<PlanRow | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState<SubscriptionPlanInput>({
    code: '',
    name: '',
    description: '',
    price: 0,
    billingCycle: 'MONTHLY',
    active: true,
    maxUsers: undefined,
  });

  const loadPlans = async () => {
    setLoading(true);
    const res = await getSubscriptionPlans();
    if (res.success && res.data) {
      setPlans(res.data as PlanRow[]);
    } else if (res.error) {
      toast.error(res.error);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadPlans();
  }, []);

  const filtered = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return plans.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.code.toLowerCase().includes(term)
    );
  }, [plans, searchTerm]);

  const handleOpenModal = (plan?: PlanRow) => {
    if (plan) {
      setEditingPlan(plan);
      setFormData({
        code: plan.code,
        name: plan.name,
        description: plan.description,
        price: plan.price,
        billingCycle: plan.billingCycle,
        active: plan.active,
        maxUsers: plan.maxUsers ?? undefined,
      });
    } else {
      setEditingPlan(null);
      setFormData({
        code: '',
        name: '',
        description: '',
        price: 0,
        billingCycle: 'MONTHLY',
        active: true,
        maxUsers: undefined,
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingPlan(null);
    setFormData({
      code: '',
      name: '',
      description: '',
      price: 0,
      billingCycle: 'MONTHLY',
      active: true,
      maxUsers: undefined,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      let result;
      if (editingPlan) {
        result = await updateSubscriptionPlan(editingPlan.id, formData);
      } else {
        result = await createSubscriptionPlan(formData);
      }
      if (result.success) {
        toast.success(editingPlan ? 'Plan updated' : 'Plan created');
        handleCloseModal();
        loadPlans();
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

  const handleDelete = async (id: string) => {
    if (window.confirm('Delete this plan?')) {
      const res = await deleteSubscriptionPlan(id);
      if (res.success) {
        toast.success('Plan deleted');
        loadPlans();
      } else {
        toast.error(res.error || 'Failed to delete plan');
      }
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
                      Subscription Plans
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                      Kelola paket langganan yang bisa dipilih store
                    </p>
                  </div>
                  <button
                    onClick={() => handleOpenModal()}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
                  >
                    <FontAwesomeIcon icon={faPlus} />
                    <span>Add Plan</span>
                  </button>
                </div>

                <div className="mb-6 bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                  <div className="relative">
                    <FontAwesomeIcon
                      icon={faSearch}
                      className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    />
                    <input
                      type="text"
                      placeholder="Search plan name or code..."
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
                          <th className="px-6 py-4 font-semibold text-gray-600 text-sm">Code</th>
                          <th className="px-6 py-4 font-semibold text-gray-600 text-sm">Name</th>
                          <th className="px-6 py-4 font-semibold text-gray-600 text-sm">Price</th>
                          <th className="px-6 py-4 font-semibold text-gray-600 text-sm">Cycle</th>
                          <th className="px-6 py-4 font-semibold text-gray-600 text-sm">Active</th>
                          <th className="px-6 py-4 font-semibold text-gray-600 text-sm text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {loading ? (
                          <tr>
                            <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                              Loading...
                            </td>
                          </tr>
                        ) : filtered.length === 0 ? (
                          <tr>
                            <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                              No plans found
                            </td>
                          </tr>
                        ) : (
                          filtered.map((p) => (
                            <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                              <td className="px-6 py-4 text-gray-700">{p.code}</td>
                              <td className="px-6 py-4">
                                <div className="flex items-center space-x-3">
                                  <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center">
                                    <FontAwesomeIcon icon={faTags} className="text-sm" />
                                  </div>
                                  <span className="font-medium text-gray-800">{p.name}</span>
                                </div>
                              </td>
                              <td className="px-6 py-4 text-gray-700">Rp {p.price.toLocaleString('id-ID')}</td>
                              <td className="px-6 py-4 text-gray-700">{p.billingCycle}</td>
                              <td className="px-6 py-4">
                                <span className={`px-2 py-1 text-xs font-medium rounded-full ${p.active ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-700'}`}>
                                  {p.active ? 'Active' : 'Inactive'}
                                </span>
                              </td>
                              <td className="px-6 py-4 text-right">
                                <div className="flex justify-end space-x-2">
                                  <button
                                    onClick={() => handleOpenModal(p)}
                                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                    title="Edit"
                                  >
                                    <FontAwesomeIcon icon={faEdit} />
                                  </button>
                                  <button
                                    onClick={() => handleDelete(p.id)}
                                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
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

                {isModalOpen && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden transform transition-all">
                      <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                        <h3 className="text-lg font-bold text-gray-800">
                          {editingPlan ? 'Edit Plan' : 'New Plan'}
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
                          <label className="block text-sm font-medium text-gray-700 mb-1">Code</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g., BASIC, PRO, PREMIUM"
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-700"
                            value={formData.code}
                            onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                          <input
                            type="text"
                            required
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-700"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                          <textarea
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-700"
                            value={formData.description ?? ''}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                            <input
                              type="number"
                              min={0}
                              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-700"
                              value={formData.price}
                              onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Billing Cycle</label>
                            <select
                              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-700"
                              value={formData.billingCycle}
                              onChange={(e) => setFormData({ ...formData, billingCycle: e.target.value as 'MONTHLY' | 'YEARLY' })}
                            >
                              <option value="MONTHLY">MONTHLY</option>
                              <option value="YEARLY">YEARLY</option>
                            </select>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Max Users</label>
                            <input
                              type="number"
                              min={0}
                              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-700"
                              value={formData.maxUsers ?? ''}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  maxUsers: e.target.value === '' ? undefined : parseInt(e.target.value, 10) || 0,
                                })
                              }
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Active</label>
                          <input
                            type="checkbox"
                            checked={formData.active ?? true}
                            onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                          />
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
                              'Save Plan'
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
