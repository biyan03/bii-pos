'use client';

import { useEffect, useMemo, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCashRegister,
  faCartPlus,
  faMinus,
  faPlus,
  faSearch,
  faTrash,
  faBoxOpen,
  faCheckCircle,
} from '@fortawesome/free-solid-svg-icons';
import { toast } from 'react-toastify';
import Header from '@/components/templates/Header';
import Sidebar from '@/components/templates/Siderbar';
import { SidebarProvider } from '@/contexts/SidebarContext';
import { NotificationProvider } from '@/contexts/NotificationContext';
import NoSSR from '@/components/NoSSR';
import { getPosProducts, createPosTransaction, PosProduct } from '@/app/actions/pos';

type CartItem = {
  productId: string;
  name: string;
  price: number;
  quantity: number;
};

export default function PosPage() {
  const [products, setProducts] = useState<PosProduct[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [search, setSearch] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoadingProducts(true);
      const result = await getPosProducts();
      if (result.success && result.data) {
        setProducts(result.data);
      } else if (result.error) {
        toast.error(result.error);
      }
      setLoadingProducts(false);
    };
    load();
  }, []);

  const filteredProducts = useMemo(() => {
    const term = search.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.sku.toLowerCase().includes(term)
    );
  }, [products, search]);

  const cartTotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const handleAddToCart = (product: PosProduct) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === product.id);
      if (existing) {
        return prev.map((i) =>
          i.productId === product.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          price: product.price,
          quantity: 1,
        },
      ];
    });
  };

  const handleChangeQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId
            ? { ...item, quantity: Math.max(1, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  };

  const handleCheckout = async () => {
    if (cart.length === 0) {
      toast.error('Cart is empty');
      return;
    }

    setSubmitting(true);
    try {
      const items = cart.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
      }));
      const result = await createPosTransaction(items);
      if (result.success) {
        toast.success('Transaction completed');
        setCart([]);
      } else if (result.error) {
        toast.error(result.error);
      } else {
        toast.error('Failed to complete transaction');
      }
    } catch (error) {
      console.error(error);
      toast.error('Unexpected error');
    } finally {
      setSubmitting(false);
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
              <div className="p-4 md:p-6 space-y-6">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                      <FontAwesomeIcon
                        icon={faCashRegister}
                        className="w-8 h-8 text-blue-500"
                      />
                      POS Terminal
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                      Process sales for Default Store
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white w-full md:w-72"
                        placeholder="Search products..."
                      />
                      <FontAwesomeIcon
                        icon={faSearch}
                        className="absolute left-3 top-2.5 text-gray-400"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                  <div className="xl:col-span-2 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-4 md:p-6">
                    <div className="flex items-center justify-between mb  -4">
                      <div className="flex items-center gap-2">
                        <FontAwesomeIcon
                          icon={faBoxOpen}
                          className="w-5 h-5 text-blue-500"
                        />
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                          Products
                        </h2>
                      </div>
                      {loadingProducts ? (
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          Loading products...
                        </span>
                      ) : (
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          {filteredProducts.length} items
                        </span>
                      )}
                    </div>
                    <div className="mt-4 max-h-[520px] overflow-y-auto scrollbar-thin">
                      {loadingProducts ? (
                        <div className="py-10 text-center text-gray-500 dark:text-gray-400 text-sm">
                          Loading products...
                        </div>
                      ) : filteredProducts.length === 0 ? (
                        <div className="py-10 text-center text-gray-500 dark:text-gray-400 text-sm">
                          No products found
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {filteredProducts.map((product) => (
                            <button
                              key={product.id}
                              onClick={() => handleAddToCart(product)}
                              className="flex flex-col items-stretch p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 hover:border-blue-500 hover:shadow-md transition-all duration-200 text-left"
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex-1">
                                  <p className="text-sm font-semibold text-gray-900 dark:text-white">
                                    {product.name}
                                  </p>
                                  <p className="text-xs text-gray-500 dark:text-gray-400">
                                    {product.sku}
                                  </p>
                                </div>
                                <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
                                  Rp{product.price.toLocaleString()}
                                </span>
                              </div>
                              <div className="mt-3 flex items-center justify-between">
                                <div className="text-xs text-gray-500 dark:text-gray-400">
                                  {product.stockQuantity != null
                                    ? `Stock: ${product.stockQuantity}`
                                    : 'Stock: -'}
                                </div>
                                <div className="flex items-center gap-2 text-xs text-blue-600 dark:text-blue-400">
                                  <FontAwesomeIcon
                                    icon={faCartPlus}
                                    className="w-3 h-3"
                                  />
                                  <span>Add to cart</span>
                                </div>
                              </div>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-4 md:p-6 flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <FontAwesomeIcon
                          icon={faCartPlus}
                          className="w-5 h-5 text-emerald-500"
                        />
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                          Cart
                        </h2>
                      </div>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {cart.length} items
                      </span>
                    </div>
                    <div className="flex-1 overflow-y-auto scrollbar-thin">
                      {cart.length === 0 ? (
                        <div className="py-8 text-center text-gray-500 dark:text-gray-400 text-sm">
                          Cart is empty
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {cart.map((item) => (
                            <div
                              key={item.productId}
                              className="flex items-start justify-between gap-3 border-b border-gray-200 dark:border-gray-700 pb-3"
                            >
                              <div className="flex-1">
                                <p className="text-sm font-semibold text-gray-900 dark:text-white">
                                  {item.name}
                                </p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                  Rp{item.price.toLocaleString()}
                                </p>
                                <div className="mt-2 flex items-center gap-2">
                                  <button
                                    onClick={() =>
                                      handleChangeQuantity(item.productId, -1)
                                    }
                                    className="w-7 h-7 flex items-center justify-center rounded-full border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                                  >
                                    <FontAwesomeIcon
                                      icon={faMinus}
                                      className="w-3 h-3"
                                    />
                                  </button>
                                  <span className="text-sm font-semibold text-gray-900 dark:text-white w-6 text-center">
                                    {item.quantity}
                                  </span>
                                  <button
                                    onClick={() =>
                                      handleChangeQuantity(item.productId, 1)
                                    }
                                    className="w-7 h-7 flex items-center justify-center rounded-full border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                                  >
                                    <FontAwesomeIcon
                                      icon={faPlus}
                                      className="w-3 h-3"
                                    />
                                  </button>
                                </div>
                              </div>
                              <div className="flex flex-col items-end gap-2">
                                <p className="text-sm font-bold text-gray-900 dark:text-white">
                                  Rp
                                  {(item.price * item.quantity).toLocaleString()}
                                </p>
                                <button
                                  onClick={() =>
                                    handleRemoveFromCart(item.productId)
                                  }
                                  className="text-xs text-red-500 hover:text-red-600 flex items-center gap-1"
                                >
                                  <FontAwesomeIcon
                                    icon={faTrash}
                                    className="w-3 h-3"
                                  />
                                  <span>Remove</span>
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="pt-4 mt-4 border-t border-gray-200 dark:border-gray-700 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          Total
                        </span>
                        <span className="text-xl font-bold text-gray-900 dark:text-white">
                          Rp{cartTotal.toLocaleString()}
                        </span>
                      </div>
                      <button
                        onClick={handleCheckout}
                        disabled={submitting || cart.length === 0}
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                      >
                        <FontAwesomeIcon
                          icon={faCheckCircle}
                          className="w-4 h-4"
                        />
                        <span>
                          {submitting ? 'Processing...' : 'Complete Sale'}
                        </span>
                      </button>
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
}

