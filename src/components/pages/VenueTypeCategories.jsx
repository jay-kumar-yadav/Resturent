import { useState } from 'react'

function VenueTypeCategories() {
  const [selectedVenueType, setSelectedVenueType] = useState('Restaurants / Cafes / Clubs / Lounges')
  const venueTypes = ['Yachts', 'Hotels', 'Restaurants / Cafes / Clubs / Lounges', 'Resorts', 'Conference']

  return (
    <section className="bg-black py-8 sm:py-12 md:py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
          {venueTypes.map((type) => (
            <button
              key={type}
              onClick={() => setSelectedVenueType(type)}
              className={`relative h-24 sm:h-28 md:h-32 w-full sm:w-40 md:w-48 rounded overflow-hidden transition-all ${
                selectedVenueType === type ? 'ring-2 sm:ring-4 ring-[#D4AF37]' : ''
              }`}
            >
              <img 
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop"
                alt={type}
                className="w-full h-full object-cover"
              />
              <div className={`absolute inset-0 flex items-center justify-center ${
                selectedVenueType === type ? 'bg-[#D4AF37]/80' : 'bg-black/60'
              }`}>
                <span className="text-white text-xs sm:text-sm font-medium text-center px-2">{type}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default VenueTypeCategories

