'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';

export default function CartPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    // Mark as hydrated - this ensures CartContext has had time to load from localStorage
    setIsHydrated(true);
  }, [cartItems]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const handleRemoveItem = (id) => removeFromCart(id);
  const handleUpdateQuantity = (id, currentQty, delta) => {
    const newQty = currentQty + delta;
    if (newQty >= 1) updateQuantity(id, newQty);
  };

  const hasItems = isHydrated && cartItems.length > 0;

  return (
    <div className="font-sans">
      <div className="flex flex-col min-h-screen font-inter">
        <Navbar />
        <main className="flex-grow bg-white min-w-0 overflow-x-hidden">
          <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 min-h-[calc(100vh-390px)] min-w-0">
            <div className="mb-4 text-gray-500 text-sm">
              <Link href="/" className="text-gray-400 hover:text-gray-600">Home</Link>
              <span className="mx-2">/</span>
              <span>Cart</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 min-w-0">
              <div className="lg:col-span-2 min-w-0">
                {!isHydrated ? (
                  <div className="py-20 text-center bg-white rounded-3xl border border-dashed border-gray-200">
                    <p className="text-gray-400 font-medium">Loading cart...</p>
                  </div>
                ) : !hasItems ? (
                  <div className="py-20 text-center bg-white rounded-3xl border border-dashed border-gray-200">
                    <span className="text-5xl">🛒</span>
                    <p className="text-gray-500 font-medium mt-4">Your cart is empty.</p>
                    <Link
                      href="/products"
                      className="inline-block mt-4 bg-[#f0312f] text-white px-8 py-3 rounded-xl font-bold hover:bg-red-700 transition-all"
                    >
                      Start Shopping
                    </Link>
                  </div>
                ) : (
                  <>
                    {/* Table: visible only on tablet and desktop (768px and up) */}
                    <div className="hidden min-[768px]:block overflow-x-auto w-full min-w-0" role="region" aria-label="Cart table">
                      <table className="min-w-full border-separate border-spacing-y-4 w-full">
                        <thead className="bg-[#f4f4f4] text-left">
                          <tr>
                            <th className="p-4 font-medium text-gray-700 min-w-0">Product</th>
                            <th className="p-4 font-medium text-gray-700">Price</th>
                            <th className="p-4 font-medium text-gray-700">Quantity</th>
                            <th className="p-4 font-medium text-gray-700">Subtotal</th>
                            <th className="p-4"></th>
                          </tr>
                        </thead>
                        <tbody>
                          {cartItems.map((item) => (
                            <tr key={item.id} className="bg-white shadow-sm border border-gray-100 rounded-md">
                              <td className="p-4 min-w-0">
                                <div className="flex items-center gap-4 min-w-0">
                                  <img
                                    src={item.image || '/Girly.png'}
                                    alt={item.name}
                                    className="w-16 h-16 shrink-0 object-contain rounded border border-gray-100 bg-gray-50 p-1"
                                    onError={(e) => { e.target.src = '/Girly.png'; }}
                                  />
                                  <span className="text-sm font-bold text-gray-800 truncate min-w-0">{item.name}</span>
                                </div>
                              </td>
                              <td className="p-4 text-gray-600">{formatCurrency(item.price)}</td>
                              <td className="p-4">
                                <div className="flex items-center gap-3">
                                  <button
                                    type="button"
                                    onClick={() => handleUpdateQuantity(item.id, item.quantity, -1)}
                                    className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-100 font-bold"
                                  >
                                    -
                                  </button>
                                  <span className="w-4 text-center font-bold">{item.quantity}</span>
                                  <button
                                    type="button"
                                    onClick={() => handleUpdateQuantity(item.id, item.quantity, 1)}
                                    className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-100 font-bold"
                                  >
                                    +
                                  </button>
                                </div>
                              </td>
                              <td className="p-4 text-[#f0312f] font-bold">
                                {formatCurrency((item.price || 0) * (item.quantity || 1))}
                              </td>
                              <td className="p-4 text-right">
                                <button
                                  type="button"
                                  onClick={() => handleRemoveItem(item.id)}
                                  className="text-gray-400 hover:text-red-500"
                                  title="Remove"
                                >
                                  🗑️
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Cards: visible only on mobile (below 768px) */}
                    <div className="block min-[768px]:hidden space-y-4 mt-4 w-full min-w-0" role="region" aria-label="Cart cards">
                      {cartItems.map((item) => (
                        <div
                          key={item.id}
                          className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex gap-4 min-w-0"
                        >
                          <div className="w-20 h-20 shrink-0 bg-gray-50 rounded-xl p-2 flex items-center justify-center">
                            <img
                              src={item.image || '/Girly.png'}
                              alt={item.name}
                              className="w-full h-full object-contain"
                              onError={(e) => { e.target.src = '/Girly.png'; }}
                            />
                          </div>
                          <div className="flex-grow flex flex-col justify-between py-1 min-w-0">
                            <div className="flex justify-between items-start gap-2 min-w-0">
                              <h4 className="font-bold text-gray-800 text-sm line-clamp-1 min-w-0">{item.name}</h4>
                              <button
                                type="button"
                                onClick={() => handleRemoveItem(item.id)}
                                className="text-gray-400 hover:text-red-500"
                              >
                                🗑️
                              </button>
                            </div>
                            <div className="flex justify-between items-end">
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleUpdateQuantity(item.id, item.quantity, -1)}
                                  className="w-7 h-7 flex items-center justify-center border border-gray-300 rounded-lg text-xs font-bold"
                                >
                                  -
                                </button>
                                <span className="w-4 text-center text-xs font-bold">{item.quantity}</span>
                                <button
                                  type="button"
                                  onClick={() => handleUpdateQuantity(item.id, item.quantity, 1)}
                                  className="w-7 h-7 flex items-center justify-center border border-gray-300 rounded-lg text-xs font-bold"
                                >
                                  +
                                </button>
                              </div>
                              <p className="text-[#f0312f] font-black text-sm">
                                {formatCurrency((item.price || 0) * (item.quantity || 1))}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => router.push('/products')}
                      className="mt-6 w-full md:w-auto border-2 border-gray-100 px-8 py-3 rounded-xl hover:border-gray-900 font-bold text-gray-700 text-sm"
                    >
                      ← Continue Shopping
                    </button>
                  </>
                )}
              </div>

               {isHydrated && hasItems && (
                <div className="flex flex-col min-w-0">
                  <div className="border border-gray-100 rounded-[32px] p-6 sm:p-8 w-full bg-[#fafafa] shadow-lg shadow-gray-100 min-w-0">
                    <h3 className="text-xl font-black mb-8 text-gray-900 uppercase tracking-tight">Cart Total</h3>
                    <div className="space-y-6">
                      <div className="flex justify-between pb-6 border-b border-gray-100">
                        <span className="text-gray-500 font-medium">Subtotal</span>
                        <span className="font-bold text-gray-900">{formatCurrency(cartTotal)}</span>
                      </div>
                      <div className="flex justify-between pb-6 border-b border-gray-100">
                        <span className="text-gray-500 font-medium">Shipping</span>
                        <span className="text-green-600 font-black uppercase text-xs tracking-widest">Calculated at Checkout</span>
                      </div>
                      <div className="flex justify-between text-2xl font-black pt-2">
                        <span className="text-gray-900">Total</span>
                        <span className="text-[#f0312f]">{formatCurrency(cartTotal)}</span>
                      </div>
                    </div>
                    {user ? (
                      <button
                        type="button"
                        onClick={() => router.push('/billing')}
                        className="mt-10 w-full bg-[#f0312f] hover:bg-red-700 text-white font-black py-4 rounded-2xl shadow-xl shadow-red-100 transition-all active:scale-95 uppercase tracking-widest text-sm"
                      >
                        Proceed to checkout
                      </button>
                    ) : (
                      <div className="mt-10 space-y-4">
                        <div className="bg-red-50 p-4 rounded-xl border border-red-100">
                          <p className="text-xs text-center text-[#f0312f] font-bold">Please login or signup to continue to checkout</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => router.push('/login')}
                          className="w-full bg-[#f0312f] hover:bg-red-700 text-white font-black py-4 rounded-2xl shadow-xl shadow-red-100 transition-all active:scale-95 uppercase tracking-widest text-sm"
                        >
                          Login to Checkout
                        </button>
                        <button
                          type="button"
                          onClick={() => router.push('/signup')}
                          className="w-full bg-white text-gray-900 border-2 border-gray-100 hover:border-gray-900 font-black py-4 rounded-2xl transition-all active:scale-95 uppercase tracking-widest text-sm"
                        >
                          Create Account
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
}
