import React from 'react'
import Navbar from '../../components/shared/Navbar/Navbar'
import Find from '../../components/pages/Find/Find'
import Footer from '../../components/shared/Footer/Footer'
import Menu from '../../components/pages/Menu/Menu'
import Rest from '../../components/pages/Restaurant/Restaurant'
import How from '../../components/pages/How-We/How'
import Tier from '../../components/pages/Tier/Tier'
import Register from '../../components/pages/Register/Register'
import Mobile from '../../components/pages/Mobile/Mobile'
import Order from '../../components/shared/Order/Order'
import Community from '../../components/pages/Community/Community'
import Rating from '../../components/pages/Rating/Rating'
import Newsletter from '../../components/shared/Newsletter/Newsletter'

const Home = () => {
  return (
    <div>
        <Navbar />
        <Find />
        <Menu />
        <Rest />
        <How />
        <Tier />
        <Register />
        <Mobile />
        <Order />
        <Community />
        <Rating />
        <Newsletter />
        <Footer />
    </div>
  )
}

export default Home