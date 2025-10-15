'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import useCart from '../lib/useCart'

export default function Header() {
  const items = useCart((s) => s.items)
  const [mounted, setMounted] = useState(false)

  // Detect client-side hydration
  useEffect(() => {
    setMounted(true)
  }, [])

  const totalCount = items.reduce((s, i) => s + i.quantity, 0)

  return (
    <header className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="font-extrabold text-xl text-gray-800 hover:text-green-600 transition"
        >
          My Store
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-6">
          <Link
            href="/"
            className="text-gray-700 font-medium hover:text-green-600 transition"
          >
            Products
          </Link>

          <Link
            href="/cart"
            className="relative flex items-center text-gray-700 font-medium hover:text-green-600 transition"
          >
            🛒 Cart
            {mounted && totalCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-green-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
                {totalCount}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  )
}