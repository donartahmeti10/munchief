import React from 'react'
import './restpage.scss'
import Navbar from '../../components/shared/Navbar/Navbar'
import Footer from '../../components/shared/Footer/Footer'
import Newsletter from '../../components/shared/Newsletter/Newsletter'
import Testimonials from '../../components/shared/Testimonials/Testimonials'
import Order from '../../components/shared/Order/Order'
import Use from '../../components/shared/Use/Use'
import Favorite from '../../components/pages/Favorite/Favorite'
import Filter from '../../components/pages/Filter/Filter'


const RestPage = () => {
  return (
    <div className='rest'>
        <Navbar />
        <Favorite />
        <Filter />
        <Use />
        <Order />
        <Testimonials />
        <Newsletter />
        <Footer />
    </div>
  )
}

export default RestPage