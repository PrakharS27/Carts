'use client';
import { useEffect, useState } from 'react';
import useCart from '../../lib/useCart';
import CartItem from '../../components/CartItem';

export default function CartPage() {
  const { items, updateQty, remove, clear } = useCart();
  const [mounted, setMounted] = useState(false);

  // Mark as mounted on client to avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  const inc = (id) => {
    const it = items.find((i) => i.id === id);
    if (it) updateQty(id, it.quantity + 1);
  };

  const dec = (id) => {
    const it = items.find((i) => i.id === id);
    if (it) updateQty(id, it.quantity - 1);
  };

  const total = items.reduce((s, i) => s + i.price * i.quantity, 0);

  if (!mounted) return null; // don't render until client

  return (
    <section className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-extrabold mb-6 text-gray-800">
        🛒 Your Cart
      </h1>

      {items.length === 0 ? (
        <div className="bg-gray-50 p-8 rounded-xl shadow-md text-center text-gray-600">
          Your cart is empty.
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((it) => (
            <CartItem
              key={it.id}
              item={it}
              onInc={inc}
              onDec={dec}
              onRemove={remove}
              className="transition-transform hover:scale-105"
            />
          ))}

          <div className="bg-white p-6 rounded-xl shadow flex flex-col md:flex-row justify-between items-center mt-6">
            <div className="text-lg md:text-xl font-medium text-gray-800">
              Total:{" "}
              <span className="font-bold text-green-600">
                ₹{(total / 100).toFixed(2)}
              </span>
            </div>
            <div className="mt-4 md:mt-0 flex gap-3">
              <button
                onClick={() => clear()}
                className="px-5 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition"
              >
                Clear
              </button>
              <button className="px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
                Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}