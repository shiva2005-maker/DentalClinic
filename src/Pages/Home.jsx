import React from 'react'
import Hero from '../Components/Hero'
import WelcomeBanner from '../Components/WelcomeBanner'
import WhyChoose from '../Components/WhyChoose'
import TreatmentsGrid from '../Components/TreatmentsGrid'
import Testimonials from '../Components/Testimonials'
import Amenities from '../Components/Amenities'

const Home = () => {
  return (
    <div>
      <Hero/>
      <WelcomeBanner/>
      <WhyChoose/>
      <TreatmentsGrid/>
      <Testimonials/>
      <Amenities/>
    </div>
  )
}

export default Home
