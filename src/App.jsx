import React from 'react'
import GetData from './pages/GetData'
import Nav from './components/Nav'
import Login from './pages/Login'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Register from './pages/Register'

const App = () => {
  return (
    <div>
      {/* <Nav/> */}
      <BrowserRouter>
      <Nav/>
        <Routes>
        <Route path='/' element={<GetData/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/Signup' element={<Register/>}/>
        
      </Routes>
      </BrowserRouter>
      
    </div>
  )
}

export default App
