import HeroWall from '../components/HeroWall'
import CredibilityBar from '../components/CredibilityBar'
import TriageWidget from '../components/TriageWidget'
import DoctorProfiles from '../components/DoctorProfiles'
import Testimonials from '../components/Testimonials'

export default function HomePage() {
  return (
    <>
      <HeroWall />
      <CredibilityBar />
      <TriageWidget />
      <DoctorProfiles />
      <Testimonials />
    </>
  )
}
