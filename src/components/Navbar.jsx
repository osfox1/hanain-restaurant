import React, { useState } from 'react'

export default function Navbar({ currentPage, setCurrentPage }) {
  const [isOpen, setIsOpen] = useState(false)
  const navItems = [
    { label: 'الرئيسية', page: 'home' },
    { label: 'القائمة', page: 'menu' },
    { label: 'اطلب الآن', page: 'order' },
    { label: 'تواصل معنا', page: 'contact' }
  ]

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-16">
        <div onClick={() => setCurrentPage('home')} className="flex items-center gap-2 cursor-pointer">
          <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
            <span className="text-white text-xl font-bold">ح</span>
          </div>
          <span className="text-2xl font-bold text-red-600">الحناين</span>
        </div>
        <div className="hidden md:flex gap-8">
          {navItems.map((item) => (
            <button key={item.page} onClick={() => setCurrentPage(item.page)}
              className={`font-semibold ${currentPage === item.page ? 'text-red-600 border-b-2 border-red-600' : 'text-gray-700'}`}>
              {item.label}
            </button>
          ))}
        </div>
        <a href="tel:+962622255550" className="hidden md:block bg-red-600 text-white px-4 py-2 rounded-lg font-bold">
          📞 اتصل
        </a>
        <button className="md:hidden text-red-600 text-2xl" onClick={() => setIsOpen(!isOpen)}>☰</button>
      </div>
      {isOpen && <div className="md:hidden bg-red-50 pb-4">
        {navItems.map((item) => (
          <button key={item.page} onClick={() => { setCurrentPage(item.page); setIsOpen(false) }}
            className="block w-full text-right px-4 py-2">
            {item.label}
          </button>
        ))}
      </div>}
    </nav>
  )
}