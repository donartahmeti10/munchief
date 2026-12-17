import React from 'react'
import Navbar from '../../components/shared/Navbar/Navbar'
import Footer from '../../components/shared/Footer/Footer'
import Supportt from '../../components/pages/Support/Supportt'
import { Pick } from '../../components/pages/Pick/Pick'
import Nearby from '../../components/pages/Nearby/Nearby'
import Chosen from '../../components/pages/Chosen/Chosen'
import Healthy from '../../components/pages/Healthy/Healthy'
import Places from '../../components/pages/Places/Places'
import City from '../../components/pages/City/City'
import Use from '../../components/shared/Use/Use'
import Order from '../../components/shared/Order/Order'
import Click from '../../components/pages/Click/Click'
import Testimonials from '../../components/shared/Testimonials/Testimonials'
import Newsletter from '../../components/shared/Newsletter/Newsletter'

const Support = () => {
  return (
    <div>
        <Navbar />
        <Supportt />
        <Pick />
        <Nearby />
        <Chosen />
        <Healthy />
        <Places />
        <City />
        <Use />
        <Order />
        <Click />
        <Testimonials />
        <Newsletter />
        <Footer />
    </div>
  )
}

export default Support