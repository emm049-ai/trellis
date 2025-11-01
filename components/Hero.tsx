export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-trellis-light via-white to-trellis-light pt-20">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-trellis-green/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-trellis-brown/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Logo */}
        <div className="flex justify-center items-center mb-8">
          <div className="relative">
            <div className="w-32 h-32 flex items-center justify-center bg-white rounded-full shadow-lg">
              <span className="text-7xl font-bold text-trellis-brown">T</span>
              <div className="absolute -bottom-2 -right-4 w-24 h-24 opacity-75">
                <svg viewBox="0 0 100 100" className="w-full h-full text-trellis-green">
                  <path d="M20 80 Q30 70 35 60 Q40 50 45 45 Q50 40 55 35 Q60 30 65 25" 
                        stroke="currentColor" 
                        strokeWidth="2.5" 
                        fill="none" 
                        strokeLinecap="round"/>
                  <circle cx="35" cy="60" r="4" fill="currentColor"/>
                  <circle cx="45" cy="45" r="4" fill="currentColor"/>
                  <circle cx="55" cy="35" r="4" fill="currentColor"/>
                  <circle cx="65" cy="25" r="5" fill="currentColor"/>
                </svg>
              </div>
            </div>
          </div>
          <span className="text-6xl font-semibold text-trellis-green ml-4">rellis</span>
        </div>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 text-balance">
          Supporting Recovery Through
          <span className="block text-trellis-green">Meaningful Employment</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-10 text-balance">
          Building pathways to sustainable careers for individuals in recovery through workforce training, 
          life skills development, and supportive employment opportunities.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#donate"
            className="bg-trellis-green text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-trellis-green/90 transition-all transform hover:scale-105 shadow-lg"
          >
            Support Our Mission
          </a>
          <a
            href="#program"
            className="bg-white text-trellis-green border-2 border-trellis-green px-8 py-4 rounded-full text-lg font-semibold hover:bg-trellis-green/5 transition-all"
          >
            Learn More
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}
