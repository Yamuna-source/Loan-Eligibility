import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './index.css'
import Login from './components/Login'
import { Route, Routes } from 'react-router-dom'
import Navbar from './dashboard/Navbar'
import FinancialForm from './components/FinancialForm'

function App() {


  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/navbar" element={<Navbar />} >
        <Route path="financialform" element={<FinancialForm />} />
      </Route>
    </Routes >
  
    </>
  )
}

export default App
