export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="relative">
                <div className="w-10 h-10 flex items-center justify-center">
                  <span className="text-2xl font-bold text-trellis-brown">T</span>
                  <div className="absolute -bottom-0.5 -right-1.5 w-6 h-6 opacity-75">
                    <svg viewBox="0 0 100 100" className="w-full h-full text-trellis-green">
                      <path d="M20 80 Q30 70 35 60 Q40 50 45 45 Q50 40 55 35 Q60 30 65 25" 
                            stroke="currentColor" 
                            strokeWidth="2" 
                            fill="none" 
                            strokeLinecap="round"/>
                      <circle cx="35" cy="60" r="3" fill="currentColor"/>
                      <circle cx="45" cy="45" r="3" fill="currentColor"/>
                      <circle cx="55" cy="35" r="3" fill="currentColor"/>
                      <circle cx="65" cy="25" r="4" fill="currentColor"/>
                    </svg>
                  </div>
                </div>
              </div>
              <span className="text-xl font-semibold text-trellis-green">rellis</span>
            </div>
            <p className="text-sm leading-relaxed max-w-md">
              Supporting recovery through meaningful employment. Building pathways to sustainable 
              careers with comprehensive training and supportive work environments.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#mission" className="hover:text-trellis-green transition-colors">
                  Our Mission
                </a>
              </li>
              <li>
                <a href="#program" className="hover:text-trellis-green transition-colors">
                  Program Model
                </a>
              </li>
              <li>
                <a href="#team" className="hover:text-trellis-green transition-colors">
                  Our Team
                </a>
              </li>
              <li>
                <a href="#donate" className="hover:text-trellis-green transition-colors">
                  Support Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Get in Touch</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="mailto:info@trellis.org" className="hover:text-trellis-green transition-colors">
                  info@trellis.org
                </a>
              </li>
              <li className="mt-4">
                <p className="text-xs opacity-75">
                  501(c)(3) Status Pending
                  <br />
                  IRS Form 1023 Submitted
                  <br />
                  Approval Expected February 2026
                </p>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm">
          <p className="text-gray-400">
            © {new Date().getFullYear()} Trellis. All rights reserved. | 
            Supporting recovery through meaningful employment.
          </p>
        </div>
      </div>
    </footer>
  );
}
