import React from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from "./pages/Home"
import Registre from './pages/registre'
import Login from './pages/login'
function App() {

  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/registre' element={<Registre/>}/>
        <Route path='/Login' element={<Login/>}/>
      </Routes>
    </BrowserRouter> 
    </>
  )
}

export default App
