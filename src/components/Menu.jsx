import React, { useState } from 'react'

export default function Menu() {
  const [cart, setCart] = useState([])
  const items = [
    { id: 1, name: 'شاورما شراك', price: 3.5, image: '🌯' },
    { id: 2, name: 'شاورما دجاج', price: 3.0, image: '🍗' },
    { id: 3, name: 'شاورما لحم', price: 4.0, image: '🥩' },
    { id: 4, name: 'بطاطا مقلية', price: 1.5, image: '🍟' },
    { id: 5, name: 'جروية', price: 2.0, image: '🧆' },
    { id: 6, name: 'عصير برتقال', price: 1.0, image: '🧃' }
  ]

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-red-600 mb-12">قائمة الطعام 🍽️</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((item) => (
            <div key={item.id} className="bg-white rounded-lg shadow-lg p-6">
              <div className="text-6xl text-center mb-4">{item.image}</div>
              <h3 className="text-xl font-bold mb-2">{item.name}</h3>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-red-600">{item.price} د.أ</span>
                <button onClick={() => setCart([...cart, item])} className="bg-red-600 text-white px-4 py-2 rounded-lg">أضف</button>
              </div>
            </div>
          ))}
        </div>
        {cart.length > 0 && (
          <div className="mt-8 p-6 bg-white rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold text-red-600 mb-4">سلة الطلب ({cart.length})</h3>
            <div className="flex justify-between">
              <span className="text-lg font-semibold">الإجمالي: {cart.reduce((sum, item) => sum + item.price, 0).toFixed(2)} د.أ</span>
              <button className="bg-red-600 text-white px-6 py-3 rounded-lg font-bold">✓ تأكيد</button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}