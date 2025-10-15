'use client'
export default function CartItem({ item, onInc, onDec, onRemove }) {
  return (
    <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow hover:shadow-lg transition">
      {/* Product Image */}
      <img
        src={item.image}
        alt={item.title}
        className="w-24 h-24 object-cover rounded-lg"
      />

      {/* Product Info */}
      <div className="flex-1">
        <div className="font-semibold text-gray-800">{item.title}</div>
        <div className="text-gray-500 text-sm">₹{(item.price / 100).toFixed(2)}</div>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => onDec(item.id)}
          className="px-3 py-1 border rounded-lg hover:bg-gray-100 transition"
        >
          -
        </button>
        <div className="px-2">{item.quantity}</div>
        <button
          onClick={() => onInc(item.id)}
          className="px-3 py-1 border rounded-lg hover:bg-gray-100 transition"
        >
          +
        </button>
      </div>

      {/* Total Price */}
      <div className="w-24 text-right font-medium text-gray-800">
        ₹{((item.price * item.quantity) / 100).toFixed(2)}
      </div>

      {/* Remove Button */}
      <button
        onClick={() => onRemove(item.id)}
        className="ml-3 text-red-500 hover:text-red-700 transition font-semibold"
      >
        Remove
      </button>
    </div>
  )
}
