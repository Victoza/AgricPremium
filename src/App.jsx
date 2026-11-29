
import './App.css'
import { Routes,Route } from 'react-router-dom'
// import Commitment from './Components/Commitment'
// import Contact from './Components/Contact'
// import Featured from './Components/Featured'
// import { Footer } from './Components/Footer'
// import Form from './Components/Form'
// import Header from './Components/Header'
// import Hero from './Components/Hero'
// import Knowledge from './Components/Knowledge'
// import Menu from './Components/Menu'
// import Services from './Components/Services'
// import ProductsPage from './pages/ProductsPage'
// import { ServicesPage } from './pages/ServicesPage'

import Footer from './Components/Footer'
import Header from './Components/Header'
import ChatWindow from './Components/ChatWindow'
import Home from './pages/Home/Home'
import Services from './pages/Services/Services'
import Articles from './pages/Articles/Articles'
import About from './pages/About/About'
import ProductsPage from './pages/Products/ProductsPage'
import Landing from './pages/Landing'
import { RiRobot2Line } from "react-icons/ri";
import { useState } from 'react'

function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  

  return (
      <div className=''>

        <Header/>
      {/* <Home/> */}
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/services' element={<Services/>}/>
          <Route path='/products' element={<ProductsPage/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/articles' element={<Articles/>}/>
          <Route path='/landing' element={<Landing/>}/>
        </Routes>
        <div className="fixed bottom-6 right-6 z-50">
  {/* Spreading wave */}
          <span  className="absolute inset-0 rounded-full bg-green-700 animate-ping opacity-75"></span>

  {/* Actual icon */}
          <RiRobot2Line onClick={() => setIsChatOpen(!isChatOpen)} size={64} className="relative bg-green-700 text-white p-4 rounded-full cursor-pointer"/>
      </div>
      {isChatOpen && (
  <ChatWindow onClose={() => setIsChatOpen(false)} />
)}
        <Footer/>
      </div>
      
  )
}

export default App
