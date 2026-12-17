import React from 'react'
import './signuppage.scss'
import Navbar from '../../components/shared/Navbar/Navbar'
import Footer from '../../components/shared/Footer/Footer'
import Signup from '../../components/shared/Signup/Signup'

const SignUpPage = () => {
  return (
    <div className='signup-page'>
        <Navbar />
        <Signup />
        <Footer />
    </div>
  )
}

export default SignUpPage