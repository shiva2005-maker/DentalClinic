import React from 'react'
import {Routes,Route} from 'react-router-dom'
import Navbar from './Components/Layout/Navbar'
import Footer from './Components/Layout/Footer'
import Home from './Pages/Home'
import About from './Pages/About'
import Treatments from './Pages/Treatments'
import FAQ from './Pages/FAQ'
import Contact from './Pages/Contact'
import Privacy from './Pages/Privacy'


const App = () => {
  return (
      <div className="min-h-screen flex flex-col">

        <Navbar />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/treatments" element={<Treatments />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy/>} />
          </Routes>
        </main>

        <Footer />

      </div>
  );
}

export default App
