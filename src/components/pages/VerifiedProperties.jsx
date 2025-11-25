function VerifiedProperties() {
  return (
    <section className="bg-black py-8 sm:py-12 md:py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#D4AF37] mb-4 sm:mb-6 uppercase" style={{ WebkitTextStroke: '1px #D4AF37', color: 'transparent' }}>
          Verified Properties
        </h2>
        <p className="text-white text-sm sm:text-base md:text-lg mb-6 sm:mb-8 max-w-3xl mx-auto px-4">
          Join a growing network listed and Verified Restaurants Get noticed, Get Verified, and stand out to attract more business today.
        </p>
        <button className="bg-[#D4AF37] hover:bg-[#B8941F] text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-medium mb-8 sm:mb-12 text-sm sm:text-base">
          Get your restaurant listed
        </button>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4 sm:gap-6 md:gap-8 opacity-60">
          {[...Array(16)].map((_, i) => (
            <div key={i} className="h-10 sm:h-12 bg-white/20 rounded flex items-center justify-center">
              <span className="text-white text-xs">Logo</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default VerifiedProperties

