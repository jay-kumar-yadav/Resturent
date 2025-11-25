const socialIcons = [
  {
    name: 'Facebook',
    path: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z'
  },
  {
    name: 'YouTube',
    path: 'M10 15l5.19-3L10 9v6zm12-3a9 9 0 01-9 9H11a9 9 0 110-18h2a9 9 0 019 9z'
  },
  {
    name: 'LinkedIn',
    path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z'
  },
  {
    name: 'Instagram',
    path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm7.406-3.345a1.441 1.441 0 11-2.882 0 1.441 1.441 0 012.882 0z'
  }
]

const partnerBadges = ['TIDS', 'ICCA', 'MPI']

const footerLinks = [
  'Restaurants',
  'Event & Venue insights',
  'Get your restaurant listed'
]

function Footer() {
  return (
    <footer className="bg-[#0B0B0B] text-white py-8 sm:py-10 px-4 sm:px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8 md:space-y-10">
        <div className="flex flex-col gap-4 sm:gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 lg:gap-10 text-xs sm:text-sm text-gray-300">
            {footerLinks.map((link) => (
              <a key={link} href="#" className="hover:text-white tracking-wide">
                {link}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4 sm:gap-6 text-gray-300">
            {socialIcons.map((icon) => (
              <a key={icon.name} href="#" className="hover:text-white transition">
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d={icon.path} />
                </svg>
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            {partnerBadges.map((badge) => (
              <div
                key={badge}
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/20 flex items-center justify-center text-xs tracking-widest text-gray-200"
              >
                {badge}
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:gap-3 border-t border-white/10 pt-4 sm:pt-6 text-xs sm:text-sm text-gray-300 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col sm:flex-row flex-wrap items-center gap-3 sm:gap-6">
            <span>Call +(91) 0000000000</span>
            <span>support@abc.com</span>
          </div>
          
        </div>
      </div>
    </footer>
  )
}

export default Footer

