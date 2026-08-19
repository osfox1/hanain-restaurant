export default function Hero() {
  return (
    <div className="bg-gradient-to-b from-red-600 to-red-500 text-white py-20 px-4 text-center">
      <h1 className="text-6xl font-bold mb-4">🍖 مطعم الحناين</h1>
      <p className="text-2xl mb-8">أفضل شاورما في عمّان</p>
      <div className="flex gap-4 justify-center">
        <button className="bg-white text-red-600 px-8 py-3 rounded-lg font-bold">🛒 اطلب الآن</button>
        <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold">📍 موقعنا</button>
      </div>
      <div className="mt-12 grid grid-cols-3 gap-4 max-w-md mx-auto">
        <div><div className="text-4xl font-bold">952</div><p>تقييم</p></div>
        <div><div className="text-4xl font-bold">4.2</div><p>نجوم</p></div>
        <div><div className="text-4xl font-bold">15+</div><p>سنة</p></div>
      </div>
    </div>
  )
}