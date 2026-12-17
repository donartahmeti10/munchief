import React from 'react'
import './addresspage.scss'
import Navbar from '../../components/shared/Navbar/Navbar'
import Footer from '../../components/shared/Footer/Footer'
import Address from '../../components/shared/Address/Address'

const AddressPage = () => {
  return (
    <div className='address-page'>
        <Navbar />
        <Address />
        <Footer/> 
    </div>
  )
}

export default AddressPage