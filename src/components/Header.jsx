import { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(true); // Start with fallback logo

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b-4 border-blue-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <div className="w-12 h-12 mr-3 flex items-center justify-center">
              {/* Always use fallback logo for reliability */}
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform duration-300">
                <div className="text-white font-bold text-xl">D</div>
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-800">
              Connection <span className="text-blue-600">D'LIAN</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-700 hover:text-blue-600 transition-colors duration-300 font-medium relative group">
              Home
              <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-4/5 transform -translate-x-1/2"></span>
            </a>
            <a href="#services" className="text-gray-700 hover:text-blue-600 transition-colors duration-300 font-medium relative group">
              Services
              <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-4/5 transform -translate-x-1/2"></span>
            </a>
            <a href="#portfolio" className="text-gray-700 hover:text-blue-600 transition-colors duration-300 font-medium relative group">
              Portfolio
              <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-4/5 transform -translate-x-1/2"></span>
            </a>
            <a href="#about" className="text-gray-700 hover:text-blue-600 transition-colors duration-300 font-medium relative group">
              About
              <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-4/5 transform -translate-x-1/2"></span>
            </a>
            <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors duration-300 font-medium relative group">
              Contact
              <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-4/5 transform -translate-x-1/2"></span>
            </a>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Start Your Project
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-blue-600 focus:outline-none focus:text-blue-600"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white rounded-lg mt-2 shadow-lg border border-gray-200">
              <a 
                href="#home" 
                onClick={() => setIsMenuOpen(false)}
                className="block text-gray-700 hover:text-blue-600 px-3 py-2 transition-colors duration-200 font-medium"
              >
                Home
              </a>
              <a 
                href="#services" 
                onClick={() => setIsMenuOpen(false)}
                className="block text-gray-700 hover:text-blue-600 px-3 py-2 transition-colors duration-200 font-medium"
              >
                Services
              </a>
              <a 
                href="#portfolio" 
                onClick={() => setIsMenuOpen(false)}
                className="block text-gray-700 hover:text-blue-600 px-3 py-2 transition-colors duration-200 font-medium"
              >
                Portfolio
              </a>
              <a 
                href="#about" 
                onClick={() => setIsMenuOpen(false)}
                className="block text-gray-700 hover:text-blue-600 px-3 py-2 transition-colors duration-200 font-medium"
              >
                About
              </a>
              <a 
                href="#contact" 
                onClick={() => setIsMenuOpen(false)}
                className="block text-gray-700 hover:text-blue-600 px-3 py-2 transition-colors duration-200 font-medium"
              >
                Contact
              </a>
              <button 
                onClick={() => {
                  setIsMenuOpen(false);
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full text-left bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-3 py-2 rounded-lg transition-colors duration-200 mt-2 font-semibold"
              >
                Start Your Project
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;