import Navigation from '../shared/Navigation'
import SearchFilter from './HeroSearchFilter'

function Hero() {
  return (
    <section className="relative min-h-screen sm:h-screen">
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&h=1080&fit=crop" 
          alt="Restaurant interior" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>
      <Navigation />
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 sm:px-6">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-3 sm:mb-4 text-center">
          Book private dining venue
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-white mb-6 sm:mb-8">12,450 Restaurants</p>
        <SearchFilter />
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-black/60"></div>
    </section>
  )
}

export default Hero

