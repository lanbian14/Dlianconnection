import { useState, useEffect } from 'react';

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section id="home" className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-700 to-cyan-500 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-300/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-128 h-128 bg-blue-300/5 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="flex flex-col lg:flex-row items-center justify-between min-h-screen py-20">
          {/* Content */}
          <div className="lg:w-1/2 text-center lg:text-left">
            <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="mb-6">
                <span className="inline-block bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium mb-4">
                  AI Innovation • Interactive Technology • Immersive Experiences
                </span>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                Where AI Meets
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-white">
                  Experience
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed max-w-2xl">
                Connection D'Lian transforms how businesses engage with their audiences through 
                cutting-edge AI and interactive technology solutions.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button 
                  onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-white text-blue-900 hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  View Our Portfolio
                </button>
                <button 
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-4 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105"
                >
                  Start Your Project
                </button>
              </div>
            </div>
          </div>

          {/* Visual Element - Always use fallback design */}
          <div className="lg:w-1/2 mt-12 lg:mt-0">
            <div className={`transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className="relative">
                <div className="w-full max-w-2xl mx-auto">
                  {/* Interactive Visual - No external image dependency */}
                  <div className="relative bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <div className="h-20 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl animate-pulse flex items-center justify-center transform hover:scale-105 transition-transform duration-300">
                        <span className="text-white text-3xl">🤖</span>
                      </div>
                      <div className="h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl animate-pulse delay-300 flex items-center justify-center transform hover:scale-105 transition-transform duration-300">
                        <span className="text-white text-3xl">✨</span>
                      </div>
                      <div className="h-20 bg-gradient-to-br from-cyan-500 to-blue-400 rounded-2xl animate-pulse delay-600 flex items-center justify-center transform hover:scale-105 transition-transform duration-300">
                        <span className="text-white text-3xl">🎮</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="h-16 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-xl animate-pulse delay-900 flex items-center justify-center transform hover:scale-105 transition-transform duration-300">
                        <span className="text-white text-2xl">🎨</span>
                      </div>
                      <div className="h-16 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl animate-pulse delay-1200 flex items-center justify-center transform hover:scale-105 transition-transform duration-300">
                        <span className="text-white text-2xl">⚙️</span>
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-white font-bold text-2xl mb-2">Connection D'LIAN</div>
                      <div className="text-cyan-200 text-base">AI & Interactive Technology</div>
                      <div className="mt-4 flex justify-center space-x-2">
                        <div className="w-2 h-2 bg-cyan-300 rounded-full animate-pulse"></div>
                        <div className="w-2 h-2 bg-blue-300 rounded-full animate-pulse delay-200"></div>
                        <div className="w-2 h-2 bg-cyan-300 rounded-full animate-pulse delay-400"></div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Floating Tech Icons */}
                  <div className="absolute -top-6 -right-6 w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl animate-bounce flex items-center justify-center shadow-lg">
                    <span className="text-white text-2xl">🤖</span>
                  </div>
                  <div className="absolute -bottom-6 -left-6 w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-xl animate-bounce delay-1000 flex items-center justify-center shadow-lg">
                    <span className="text-white text-lg">✨</span>
                  </div>
                  <div className="absolute top-1/4 -left-4 w-8 h-8 bg-white/90 rounded-full animate-bounce delay-500 flex items-center justify-center shadow-lg">
                    <span className="text-blue-900 text-sm">🎮</span>
                  </div>
                  <div className="absolute top-3/4 -right-4 w-6 h-6 bg-cyan-300 rounded-full animate-bounce delay-700 shadow-lg"></div>
                  
                  {/* Subtle glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 rounded-3xl blur-xl -z-10 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;