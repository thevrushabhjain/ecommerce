import { useState } from 'react'
import './App.css'
import { HomePage } from './pages/HomePage'
import { Routes, Route } from 'react-router'
import { CheckOut } from './pages/CheckOut'

function App() {
  return (
    <>
    <Routes>
      <Route path="/checkout" element={< CheckOut />}></Route>
      <Route path= "/" element={<HomePage />}></Route>
    </Routes>
    </>
  )
}

export default App