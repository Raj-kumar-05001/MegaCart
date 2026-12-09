import React from 'react'
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Login from './Pages/Login'
import Signup from './Pages/Signup'
import About from './Pages/About'
import Contact from './Pages/Contact'
import Orders from './Pages/Orders'
import Profile from './Pages/Profile'
import Cart from './Pages/Cart'
import Products from './Pages/Products'
import Header from './Components/Header'
import Footer from './Components/Footer'

const App = () => {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/login' element={<Login />}/>
        <Route path='/signup' element={<Signup />}/>
        <Route path='/about' element={<About />}/>
        <Route path='/contact' element={<Contact />}/>
        <Route path='/orders' element={<Orders />}/>
        <Route path='/cart' element={<Cart />}/>
        <Route path='/products' element={<Products />}/>
        <Route path='/profile' element={<Profile />}/>


      </Routes>
      <Footer/>
    </BrowserRouter>
  )
}

export default App