import React from 'react'
import Navbar from './Components/Navbar'
import Home from './Pages/Home'
import Footer from './Components/Footer'

const App = () => {
  return (
    <div className="min-h-screen selection:bg-electric-blue/30 selection:text-electric-blue transition-colors duration-500">
      <Navbar />
      <Home />
      <Footer />
    </div>
  )
}

export default App
