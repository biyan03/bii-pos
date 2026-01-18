'use client';

import { useEffect, useMemo, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faPlus,
  faEdit,
  faTrash,
  faBoxOpen,
  faSearch,
  faTag,
  faHashtag,
} from '@fortawesome/free-solid-svg-icons';
import { toast } from 'react-toastify';
import Header from '@/components/templates/Header';
import Sidebar from '@/components/templates/Siderbar';
import { SidebarProvider } from '@/contexts/SidebarContext';
import { NotificationProvider } from '@/contexts/NotificationContext';
import NoSSR from '@/components/NoSSR';
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  ProductInput,
} from '@/app/actions/product';

type ProductRow = {
  id: string;
  name: string;
  sku: string;
  price: number;
  quantity: number;
  createdAt: Date;
};

export default function ProductsPage() {
  const [products, setProducts] = useState<ProductRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductRow | null>(null);

  const [formData, setFormData] = useState<ProductInput>({
    name: '',
    sku: '',
    price: 0,
    quantity: 0,
  });

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const result = await getProducts();
      if (result.success && result.data) {
        const list: ProductRow[] = result.data.map((p) => ({
          id: p.id,
          name: p.name,
          sku: p.sku,
          price: p.price,
          quantity: p.quantity,
          createdAt: p.createdAt,
        }));
        setProducts(list);
      } else if (result.error) {
        toast.error(result.error);
      }
      setLoading(false);
    };
    load();
  }, []);

  const filteredProducts = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.sku.toLowerCase().includes(term)
    );
  }, [products, searchTerm]);

  const handleOpenModal = (product?: ProductRow) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        sku: product.sku,
        price: product.price,
        quantity: product.quantity,
      });
    } else {
      setEditingProduct(null);
      setFormData({
        name: '',
        sku: '',
        price: 0,
        quantity: 0,
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (!formData.name || !formData.sku) {
        toast.error('Name and SKU are required');
        return;
      }
      if (formData.price <= 0) {
        toast.error('Price must be greater than zero');
        return;
      }
      if (formData.quantity < 0) {
        toast.error('Quantity cannot be negative');
        return;
      }

      let result;
      if (editingProduct) {
        result = await updateProduct(editingProduct.id, formData);
      } else {
        result = await createProduct(formData);
      }

      if (result.success) {
        toast.success(
          editingProduct ? 'Product updated successfully' : 'Product created successfully'
        );

        const reload = await getProducts();
        if (reload.success && reload.data) {
          const list: ProductRow[] = reload.data.map((p) => ({
            id: p.id,
            name: p.name,
            sku: p.sku,
            price: p.price,
            quantity: p.quantity,
            createdAt: p.createdAt,
          }));
          setProducts(list);
        }

        handleCloseModal();
      } else if (result.error) {
        toast.error(result.error);
      } else {
        toast.error('Operation failed');
      }
    } catch (error) {
      console.error(error);
      toast.error('Unexpected error');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;

    const result = await deleteProduct(id);
    if (result.success) {
      toast.success('Product deleted');
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } else if (result.error) {
      toast.error(result.error);
    }
  };

  return (
    <SidebarProvider>
      <NotificationProvider>
        <div className="h-screen bg-white dark:bg-gray-900 flex overflow-hidden">
          <Sidebar />
          <main className="flex-1 flex flex-col overflow-hidden min-w-0">
            <NoSSR
              fallback={
                <header className="bg-white py-4 px-6 flex items-center justify-between dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                  <div className="h-8" />
                </header>
              }
            >
              <Header />
            </NoSSR>
            <div className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-thin smooth-scroll">
              <div className="p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                      <FontAwesomeIcon
                        icon={faBoxOpen}
                        className="w-6 h-6 text-blue-500"
                      />
                      Products
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                      Manage products and stock for Default Store
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Search products..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white w-full sm:w-64"
                      />
                      <FontAwesomeIcon
                        icon={faSearch}
                        className="absolute left-3 top-3 text-gray-400"
                      />
                    </div>
                    <button
                      onClick={() => handleOpenModal()}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2 transition-colors"
                    >
                      <FontAwesomeIcon icon={faPlus} />
                      Add Product
                    </button>
                  </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden border border-gray-200 dark:border-gray-700">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
                        <tr>
                          <th className="px-6 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            Name
                          </th>
                          <th className="px-6 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            SKU
                          </th>
                          <th className="px-6 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            Price
                          </th>
                          <th className="px-6 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            Stock
                          </th>
                          <th className="px-6 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                        {loading ? (
                          <tr>
                            <td
                              colSpan={5}
                              className="px-6 py-4 text-center text-gray-500 dark:text-gray-400"
                            >
                              Loading products...
                            </td>
                          </tr>
                        ) : filteredProducts.length === 0 ? (
                          <tr>
                            <td
                              colSpan={5}
                              className="px-6 py-4 text-center text-gray-500 dark:text-gray-400"
                            >
                              No products found
                            </td>
                          </tr>
                        ) : (
                          filteredProducts.map((product) => (
                            <tr
                              key={product.id}
                              className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                            >
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center">
                                  <div className="h-8 w-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 mr-3">
                                    <FontAwesomeIcon
                                      icon={faTag}
                                      className="w-4 h-4"
                                    />
                                  </div>
                                  <div className="text-sm font-medium text-gray-900 dark:text-white">
                                    {product.name}
                                  </div>
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                                <div className="flex items-center gap-2">
                                  <FontAwesomeIcon
                                    icon={faHashtag}
                                    className="w-3 h-3 text-gray-400"
                                  />
                                  <span>{product.sku}</span>
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                                Rp{product.price.toLocaleString()}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                                {product.quantity}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                <div className="flex space-x-3">
                                  <button
                                    onClick={() => handleOpenModal(product)}
                                    className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                                    title="Edit"
                                  >
                                    <FontAwesomeIcon icon={faEdit} />
                                  </button>
                                  <button
                                    onClick={() => handleDelete(product.id)}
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

                {isModalOpen && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm p-4">
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl w-full max-w-md transform transition-all">
                      <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                          {editingProduct ? 'Edit Product' : 'Add New Product'}
                        </h2>
                        <button
                          onClick={handleCloseModal}
                          className="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300 transition-colors"
                        >
                          ×
                        </button>
                      </div>
                      <form onSubmit={handleSubmit} className="p-6 space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Name
                          </label>
                          <input
                            type="text"
                            value={formData.name}
                            onChange={(e) =>
                              setFormData((prev) => ({
                                ...prev,
                                name: e.target.value,
                              }))
                            }
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            SKU
                          </label>
                          <input
                            type="text"
                            value={formData.sku}
                            onChange={(e) =>
                              setFormData((prev) => ({
                                ...prev,
                                sku: e.target.value,
                              }))
                            }
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                              Price
                            </label>
                            <input
                              type="number"
                              min={0}
                              step="0.01"
                              value={formData.price}
                              onChange={(e) =>
                                setFormData((prev) => ({
                                  ...prev,
                                  price: Number(e.target.value),
                                }))
                              }
                              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                              Quantity
                            </label>
                            <input
                              type="number"
                              min={0}
                              value={formData.quantity}
                              onChange={(e) =>
                                setFormData((prev) => ({
                                  ...prev,
                                  quantity: Number(e.target.value),
                                }))
                              }
                              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                          </div>
                        </div>
                        <div className="flex items-center justify-end gap-3 pt-2">
                          <button
                            type="button"
                            onClick={handleCloseModal}
                            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold"
                          >
                            {editingProduct ? 'Save Changes' : 'Create Product'}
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
