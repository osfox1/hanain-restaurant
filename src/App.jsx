import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Menu from './components/Menu'
import Order from './components/Order'
import Reviews from './components/Reviews'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  return (
    <div className="bg-white min-h-screen">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      {currentPage === 'home' && <><Hero /><Menu /><Reviews /></>}
      {currentPage === 'menu' && <Menu />}
      {currentPage === 'order' && <Order />}
      {currentPage === 'contact' && <Contact />}
      <Footer />
    </div>
  )
}

export default App