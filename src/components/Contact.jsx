export default function Contact() {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-red-600 mb-12">تواصل معنا 📞</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <div className="text-6xl mb-4">📱</div>
            <h3 className="text-2xl font-bold text-red-600 mb-2">الهاتف</h3>
            <a href="tel:+962622255550" className="text-red-600 font-semibold">(06) 222 5550</a>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <div className="text-6xl mb-4">📍</div>
            <h3 className="text-2xl font-bold text-red-600 mb-2">الموقع</h3>
            <p>ش. عبد الرحمن الكواكبي، عمّان</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <div className="text-6xl mb-4">🕐</div>
            <h3 className="text-2xl font-bold text-red-600 mb-2">الساعات</h3>
            <p>6:00 ص - 2:30 ص</p>
          </div>
        </div>
      </div>
    </section>
  )
}