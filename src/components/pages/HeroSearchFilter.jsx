function SearchFilter() {
  return (
    <div className="bg-white rounded-lg p-3 sm:p-4 flex flex-col md:flex-row items-stretch md:items-center gap-3 sm:gap-4 w-full max-w-4xl">
      <div className="flex-1 flex items-center gap-2 px-3 sm:px-4 py-2.5 sm:py-2 border border-gray-300 rounded">
        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <input type="text" placeholder="Where's your party?" className="flex-1 outline-none text-gray-700 text-sm sm:text-base" />
      </div>
      <div className="flex-1 flex items-center gap-2 px-3 sm:px-4 py-2.5 sm:py-2 border border-gray-300 rounded">
        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <input type="text" placeholder="What's your event?" className="flex-1 outline-none text-gray-700 text-sm sm:text-base" />
      </div>
      <div className="flex-1 flex items-center gap-2 px-3 sm:px-4 py-2.5 sm:py-2 border border-gray-300 rounded">
        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
        <input type="text" placeholder="How many guests?" className="flex-1 outline-none text-gray-700 text-sm sm:text-base" />
      </div>
      <button className="bg-[#D4AF37] hover:bg-[#B8941F] text-white px-4 sm:px-6 lg:px-8 py-2.5 sm:py-2 rounded-lg font-medium flex items-center justify-center gap-2 whitespace-nowrap text-sm sm:text-base">
        <span className="hidden sm:inline">Explore 12M Restaurants</span>
        <span className="sm:hidden">Explore</span>
        <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </button>
    </div>
  )
}

export default SearchFilter

