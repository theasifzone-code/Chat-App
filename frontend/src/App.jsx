import React from 'react'
import Home from './pages/Home'
import { BrowserRouter, Routes,Route } from 'react-router-dom'
import Register from './pages/register'
import Login from './pages/Login'
const App = () => {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Register/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/home' element={<Home/>}/>

    </Routes>
    </BrowserRouter>
  )
}

export default App
