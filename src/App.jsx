import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './router/Home'
import Contact from './router/Contact'
import About from './router/About'
import SingUp from './router/SingUp'





function App() {
  return (
    <div>
      <Navbar/>
      <Routes>
       <Route path='/' element={<Home/>}/>
       <Route path='Contact' element={<Contact/>}/>
       <Route path='About' element={<About/>}/>
       <Route path='SignUp' element={<SingUp/>}/>
      </Routes>
    </div>
  )
}

export default App