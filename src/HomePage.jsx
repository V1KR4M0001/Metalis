import Hero_section from './Main_Section/Hero_section.jsx'
import Marquee_section from './Main_Section/Marquee_section.jsx'
import Main1 from './Main_Section/main1.jsx'
import OurWork from './Main_Section/Our_Work.jsx'
import WhyAlufurn from './Main_Section/Why_Alufurn.jsx'
import AboutTeam from './Main_Section/AboutTeam.jsx'
import Gallery from './Main_Section/Gallery.jsx'
import ContinueExploring from './Main_Section/ContinueExploring.jsx'
import PrivateConsultation from './Main_Section/PrivateConsultation.jsx'

function HomePage() {
  return (
    <>
      <Hero_section />
      <Marquee_section />
      <Main1 />
      <OurWork />
      <WhyAlufurn />
      <AboutTeam />
      <Gallery />
      <ContinueExploring />
      <PrivateConsultation />
    </>
  )
}

export default HomePage
