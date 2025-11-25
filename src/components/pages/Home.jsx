import Hero from './Hero'
import AvailableAcross from './AvailableAcross'
import VerifiedProperties from './VerifiedProperties'
import VenueTypeCategories from './VenueTypeCategories'
import TopVenues from './TopVenues'
import EventTypes from './EventTypes'
import YourPartner from './YourPartner'
import EventVenueInsights from './EventVenueInsights'
import Footer from '../shared/Footer'

function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Hero />
      <AvailableAcross />
      <VerifiedProperties />
      <VenueTypeCategories />
      <TopVenues />
      <EventTypes />
      <YourPartner />
      <EventVenueInsights />
      <Footer />
    </div>
  )
}

export default Home

