import HeroSection from '../sections/HeroSection.jsx'
import Speciality from '../sections/Speciality.jsx'
import TrainingSection from '../sections/TrainingSection.jsx'
import Testimonials from '../sections/Testimonials.jsx'
import Newsletter from '../sections/Newsletter.jsx'

function Home() {
  return (
    <div className="grid gap-3">
      <HeroSection />
      <Speciality />
      <TrainingSection />
      <Testimonials />
      <Newsletter />
    </div>
  )
}

export default Home