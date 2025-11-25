function AvailableAcross() {
  const destinations = [
    'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=400&fit=crop'
  ]

  return (
    <section className="bg-black py-8 sm:py-12 md:py-16 px-4 sm:px-6">
      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#D4AF37] text-center mb-6 sm:mb-8 md:mb-12 uppercase">Available Across</h2>
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {destinations.map((img, num) => (
          <div key={num} className="relative h-48 sm:h-56 md:h-64 rounded overflow-hidden group">
            <img 
              src={img}
              alt={`Destination 0${num + 1}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center">
              <p className="text-white text-xs sm:text-sm mb-1 sm:mb-2 px-2 text-center">Top Rated Restaurants</p>
              <p className="text-white font-semibold text-sm sm:text-base">Destination 0{num + 1}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default AvailableAcross

