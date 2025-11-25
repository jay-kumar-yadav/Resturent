function EventTypes() {
  const eventTypes = [
    'Festivals', 
    'Trade Shows & Exhibitions', 
    'Weddings - Outdoor', 
    'Corporate Events', 
    'Product Launches', 
    'Tournament', 
    'Meetings', 
    'Weddings - Indoor', 
    'Parties and Celebrations'
  ]

  return (
    <section className="bg-black py-8 sm:py-12 md:py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 sm:mb-8 gap-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#D4AF37] uppercase">Event Types</h2>
          <button className="bg-[#D4AF37] hover:bg-[#B8941F] text-white px-4 sm:px-6 py-2 rounded-lg font-medium text-xs sm:text-sm whitespace-nowrap">
            See all event types
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {eventTypes.map((event) => (
            <div key={event} className="relative h-40 sm:h-44 md:h-48 rounded overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&h=400&fit=crop"
                alt={event}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                <p className="text-white font-medium text-center px-3 sm:px-4 text-sm sm:text-base">{event}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default EventTypes

