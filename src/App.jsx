import { useState } from 'react'
import './App.css'
import { HomePage } from './pages/HomePage'
import { Routes, Route } from 'react-router'
import { CheckOut } from './pages/CheckOut/CheckOut'
import { Orders } from './pages/Orders'
import { Tracking } from './pages/Tracking'


function App() {
  return (
    <>
    <Routes>
      <Route index element={<HomePage />}></Route>
      <Route path="checkout" element={< CheckOut />}></Route>
      <Route path= "orders" element={<Orders />}></Route>
      <Route path= "tracking" element={<Tracking />}></Route>
    </Routes>
    </>
  )
}

export default App