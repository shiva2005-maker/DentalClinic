import Hero from '../Components/Hero'
import WelcomeBanner from '../Components/WelcomeBanner'
import WhyChoose from '../Components/WhyChoose'
import TreatmentsGrid from '../Components/TreatmentsGrid'
import Testimonials from '../Components/Testimonials'
import Amenities from '../Components/Amenities'
import ClinicDetails from '../Components/ClinicDetails'

const Home = () => {
  return (
    <div>
      <Hero/>
      <WelcomeBanner/>
      <WhyChoose/>
      <TreatmentsGrid/>
      <Testimonials/>
      <Amenities/>
      <ClinicDetails/>
    </div>
  )
}

export default Home
