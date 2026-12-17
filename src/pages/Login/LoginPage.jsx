import React from 'react'
import './loginpage.scss'
import Navbar from '../../components/shared/Navbar/Navbar'
import Footer from '../../components/shared/Footer/Footer'
import Login from '../../components/shared/Login/Login'

const LoginPage = () => {
  return (
    <div className='loginpage'>
        <Navbar />
        <Login />
        <Footer />
    </div>
  )
}

export default LoginPage