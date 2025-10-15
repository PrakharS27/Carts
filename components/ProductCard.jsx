'use client'
import useCart from '../lib/useCart'

export default function ProductCard({ product }) {
  const add = useCart((s) => s.add)

  console.log(product,"popo")

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col hover:shadow-xl transition-all duration-300">
       {/* Product Image */}
      <div className="flex justify-center items-center p-4">
        <img
          src={product.image}
          alt={product.title}
          className="w-32 h-32 object-contain"
        />
      </div>

      {/* Product Details */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-gray-800 text-lg">{product.title}</h3>

        <div className="mt-3 flex items-center justify-between">
          <div className="text-green-600 font-bold text-lg">
            ₹{(product.price / 100).toFixed(2)}
          </div>
          <button
            onClick={() => add(product)}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}