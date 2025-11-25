function EventVenueInsights() {
  const articles = [
    { 
      title: 'Trends in the USA Event Industry for 2025', 
      category: 'Event',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop' 
    },
    { 
      title: 'Large-Scale Event Venue in USA', 
      category: 'Large-Scale Event Venue',
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&h=300&fit=crop' 
    },
    { 
      title: 'From Stress to Success', 
      category: 'Event',
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&h=300&fit=crop' 
    },
    { 
      title: 'Discover the at USA Opera', 
      category: 'Event',
      image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&h=300&fit=crop' 
    }
  ]

  return (
    <section className="bg-black py-8 sm:py-12 md:py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#D4AF37] mb-6 sm:mb-8 md:mb-12 uppercase">Event & Venue Insights</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {articles.map((article, i) => (
            <div key={i} className="bg-transparent rounded-lg overflow-hidden">
              <div className="relative">
                <img src={article.image} alt={article.title} className="w-full h-48 sm:h-56 md:h-64 object-cover" />
              </div>
              <div className="mt-3 sm:mt-4">
                <span className="inline-block bg-black text-white px-2 sm:px-3 py-1 text-xs sm:text-sm mb-2">
                  {article.category}
                </span>
                <h3 className="text-white font-semibold text-base sm:text-lg mt-2">{article.title}</h3>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button className="bg-[#D4AF37] hover:bg-[#B8941F] text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-medium text-sm sm:text-base">
            All articles
          </button>
        </div>
      </div>
    </section>
  )
}

export default EventVenueInsights

