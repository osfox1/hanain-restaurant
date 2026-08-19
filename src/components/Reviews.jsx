export default function Reviews() {
  const reviews = [
    { id: 1, author: 'يزن الشلهوب', rating: 5, text: 'افضل شاورما!', date: 'قبل سنة' },
    { id: 2, author: 'محمد عوادالله', rating: 5, text: 'رائع جداً!', date: 'قبل شهرين' },
    { id: 3, author: 'ندين الزير', rating: 4, text: 'زاكي وممتاز', date: 'قبل شهر' }
  ]

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-red-600 mb-12">تقييمات العملاء ⭐</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div key={review.id} className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-bold">{review.author}</h3>
              <p className="text-yellow-500 my-2">{'⭐'.repeat(review.rating)}</p>
              <p className="text-gray-600 mb-2">{review.text}</p>
              <p className="text-gray-400 text-sm">{review.date}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <div className="inline-block bg-red-600 text-white rounded-lg p-8">
            <div className="text-6xl font-bold">4.2</div>
            <p className="mt-2">⭐⭐⭐⭐ من 952 تقييم</p>
          </div>
        </div>
      </div>
    </section>
  )
}