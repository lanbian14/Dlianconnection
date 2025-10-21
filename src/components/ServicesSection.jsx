const ServicesSection = () => {
  const services = [
    {
      icon: "🤖",
      title: "AI Chatbot Development",
      description: "Intelligent conversational AI solutions that enhance customer engagement and automate interactions with natural language processing and machine learning capabilities.",
      features: ["Natural Language Processing", "Multi-platform Integration", "Custom Training Models", "Real-time Analytics", "Voice & Text Support", "24/7 Automated Support"]
    },
    {
      icon: "🎨",
      title: "TouchDesigner Visual Systems",
      description: "Real-time interactive visual experiences using TouchDesigner for live events, installations, and immersive environments that respond to audience interaction.",
      features: ["Real-time Rendering", "Interactive Visuals", "Sensor Integration", "Live Performance Tools", "Projection Mapping", "Audio-Visual Synchronization"]
    },
    {
      icon: "✨",
      title: "Interactive Installations",
      description: "Cutting-edge interactive installations that blend physical and digital worlds, creating memorable experiences through motion sensors, touch interfaces, and immersive technology.",
      features: ["Motion Detection", "Touch Interfaces", "Immersive Environments", "Multi-user Experiences", "Custom Hardware Integration", "Real-time Feedback Systems"]
    },
    {
      icon: "🏎️",
      title: "EV Go-Kart & Smart Playground Technology",
      description: "Revolutionary electric go-kart systems and smart playground equipment that combine entertainment with educational technology for next-generation recreational experiences.",
      features: ["Electric Vehicle Systems", "Smart Safety Features", "IoT Integration", "Performance Analytics", "Remote Monitoring", "Educational Gaming Elements"]
    },
    {
      icon: "🎮",
      title: "Digital Playground Design",
      description: "Innovative digital playground solutions that merge physical play with interactive technology, creating engaging learning environments for children and families.",
      features: ["Interactive Play Elements", "Educational Content", "Safety Monitoring", "Adaptive Difficulty", "Multi-age Compatibility", "Progress Tracking"]
    },
    {
      icon: "⚙️",
      title: "Custom Tech Integration",
      description: "Bespoke technology solutions tailored to your specific needs, integrating various systems and platforms to create seamless, efficient, and innovative experiences.",
      features: ["System Integration", "API Development", "Custom Software", "Hardware Solutions", "Cloud Infrastructure", "Scalable Architecture"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full mb-6">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Our <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Expertise</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
            Connection D'Lian specializes in cutting-edge AI and interactive technology solutions, 
            transforming how businesses engage with their audiences through innovative digital experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border border-white/20 hover:border-blue-200/50 relative overflow-hidden"
            >
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Content */}
              <div className="relative z-10">
                <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-100 to-cyan-100 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-3xl">{service.icon}</span>
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="text-slate-600 mb-6 leading-relaxed text-sm">
                  {service.description}
                </p>
                
                <div className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center text-sm text-slate-700">
                      <div className="w-1.5 h-1.5 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full mr-3 flex-shrink-0"></div>
                      <span className="group-hover:text-slate-900 transition-colors duration-300">{feature}</span>
                    </div>
                  ))}
                </div>
                
                {/* Hover effect indicator */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-cyan-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="inline-flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Start Your Project
            </button>
            <button 
              onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white/80 backdrop-blur-sm hover:bg-white text-slate-700 hover:text-blue-600 px-8 py-4 rounded-xl text-lg font-bold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl border border-slate-200 hover:border-blue-200"
            >
              View Our Work
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;