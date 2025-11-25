function TopVenues() {
  return (
    <section className="bg-black py-8 sm:py-12 md:py-16 px-4 sm:px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="p-4 sm:p-6 md:p-8 relative">
          <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 items-start">
            <div className="flex-1 w-full">
              <div className="flex items-start gap-3 sm:gap-4 md:gap-6 mb-6 sm:mb-8">
                <div className="flex flex-col">
                  <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold uppercase leading-none" style={{ WebkitTextStroke: '2px #D4AF37', color: 'transparent' }}>
                    TOP
                  </h2>
                  <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold uppercase leading-none" style={{ WebkitTextStroke: '2px #D4AF37', color: 'transparent' }}>
                    VENUES
                  </h2>
                </div>
              </div>
              <div className="max-w-2xl">
                <p className="text-white text-base sm:text-lg mb-3 sm:mb-4">
                  Introducing <span className="text-[#D4AF37] font-semibold">Top Restaurants</span> your guide to discovering the finest venue.
                </p>
                <p className="text-white text-sm sm:text-base mb-4 sm:mb-6 leading-relaxed">
                  By exploring each venue through the lens of a professional event organizer, we deliver in-depth insights and critical details, helping you make well-informed decisions for your upcoming events. Check out our latest feature on SO/ Uptown below and get inspired!
                </p>
                <button className="bg-[#D4AF37] hover:bg-[#B8941F] text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg font-medium flex items-center gap-2 mb-3 sm:mb-4 text-sm sm:text-base">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                  Watch on YouTube
                </button>
                
         
                <p className="text-white text-xs sm:text-sm">Fairmont Bab Al Bahr Abu Dhabi</p>
              </div>
            </div>

       
            <div className="flex-1 lg:flex-shrink-0 relative w-full lg:w-auto">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&h=600&fit=crop"
                  alt="Fairmont Bab Al Bahr"
                  className="w-full h-auto object-cover rounded"
                />
           
                <div className="absolute bottom-0 left-0 bg-black/60 p-4 sm:p-6 w-full">
                  <p className="text-white text-xs sm:text-sm mb-1">Discover</p>
                  <p className="text-white text-lg sm:text-xl font-bold mb-1">Fairmont Bab Al Bahr</p>
                  <p className="text-white text-xs sm:text-sm">Abu Dhabi Venues by Top Venues</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TopVenues

