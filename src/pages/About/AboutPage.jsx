import React from 'react'
import Navbar from '../../components/shared/Navbar/Navbar'
import Use from '../../components/shared/Use/Use'
import Order from '../../components/shared/Order/Order'
import Testimonials from '../../components/shared/Testimonials/Testimonials'
import Newsletter from '../../components/shared/Newsletter/Newsletter'
import Footer from '../../components/shared/Footer/Footer'
import About from '../../components/pages/About/About'
import Offers from '../../components/pages/Offers/Offers'
import Burgers from '../../components/pages/Burgers/Burgers'
import Appetizers from '../../components/pages/Appetizers/Appetizers'
import Soup from '../../components/pages/Soup/Soup'
import Drink from '../../components/pages/Drink/Drink'
import Kids from '../../components/pages/Kids/Kids'
import Cake from '../../components/pages/Cake/Cake'

const AboutPage = () => {
  return (
    <div>
        <Navbar />
        <About />
        <Offers />
        <Burgers />
        <Appetizers />
        <Soup />
        <Drink /> 
        <Kids />
        <Cake />
        <Use />
        <Order />
        <Testimonials />
        <Newsletter />
        <Footer />
    </div>
  )
}

export default AboutPage