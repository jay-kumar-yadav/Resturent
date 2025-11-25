function YourPartner() {
  return (
    <section className="relative py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6">
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1920&h=800&fit=crop"
          alt="Chef and partner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70"></div>
      </div>
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4 sm:mb-6 uppercase px-4">
          Your Partner In Finding The Perfect Venue
        </h2>
        <p className="text-white text-sm sm:text-base md:text-lg mb-6 sm:mb-8 px-4">
          Let an expert work alongside you to find the ideal restaurant, providing all the necessary information to help you select the best option from a range of excellent choices.
        </p>
        <button className="bg-[#D4AF37] hover:bg-[#B8941F] text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-medium text-sm sm:text-base">
          Ask a restaurant advisor
        </button>
      </div>
    </section>
  )
}

export default YourPartner

