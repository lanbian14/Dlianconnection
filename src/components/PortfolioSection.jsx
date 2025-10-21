const PortfolioSection = () => {
  const projects = [
    {
      title: "Immersive VR Documentary Series",
      category: "VR Film Production",
      description: "Award-winning VR documentary series that transports viewers into historical events, creating unprecedented emotional connections through immersive storytelling.",
      image: "https://images.unsplash.com/photo-1592478411213-6153e4ebc696?w=600&h=400&fit=crop",
      technologies: ["360° Filming", "Spatial Audio", "VR Storytelling", "Post-Production"]
    },
    {
      title: "Interactive Brand Pavilion",
      category: "Event Technology",
      description: "Revolutionary trade show experience combining AR, gesture recognition, and AI to create memorable brand interactions for Fortune 500 company.",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop",
      technologies: ["Augmented Reality", "Gesture Control", "Interactive Displays", "Real-time Analytics"]
    },
    {
      title: "AI-Powered Learning Playground",
      category: "Interactive Playgrounds",
      description: "Innovative educational installation that adapts to children's learning styles using AI, creating personalized play experiences in museums.",
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=400&fit=crop",
      technologies: ["Machine Learning", "Interactive Gaming", "Educational Design", "Adaptive Learning"]
    },
    {
      title: "Luxury Brand Commercial Campaign",
      category: "Commercial Production",
      description: "High-end commercial production featuring cutting-edge cinematography and post-production techniques for international luxury brand launch.",
      image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600&h=400&fit=crop",
      technologies: ["4K Production", "Color Grading", "Motion Graphics", "Multi-platform Delivery"]
    },
    {
      title: "Smart Event Experience Platform",
      category: "Event Technology",
      description: "Comprehensive event technology solution featuring AI-powered networking, real-time engagement tracking, and personalized content delivery.",
      image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&h=400&fit=crop",
      technologies: ["AI Matching", "Real-time Analytics", "Mobile Integration", "Cloud Platform"]
    },
    {
      title: "Immersive Brand Activation",
      category: "Brand Activations",
      description: "Multi-sensory brand experience combining VR, interactive installations, and AI-driven personalization for major product launch campaign.",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
      technologies: ["VR Experiences", "Sensor Integration", "Personalization AI", "Data Analytics"]
    },
    {
      title: "Educational VR Experience",
      category: "VR Film Production",
      description: "Immersive educational content that brings historical events to life, used in schools and museums worldwide to enhance learning outcomes.",
      image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=600&h=400&fit=crop",
      technologies: ["Educational VR", "Historical Recreation", "Interactive Learning", "Multi-platform Support"]
    },
    {
      title: "Corporate Innovation Hub",
      category: "Interactive Playgrounds",
      description: "State-of-the-art innovation center featuring interactive walls, collaborative spaces, and AI-powered ideation tools for Fortune 100 company.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop",
      technologies: ["Interactive Surfaces", "Collaboration Tools", "AI Integration", "Smart Environments"]
    },
    {
      title: "Automotive Brand Experience",
      category: "Brand Activations",
      description: "Revolutionary automotive showroom experience featuring VR test drives, AI-powered customization, and immersive brand storytelling.",
      image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&h=400&fit=crop",
      technologies: ["VR Simulation", "Product Configurator", "Brand Storytelling", "Customer Journey"]
    }
  ];

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">
            Our <span className="text-blue-600">Portfolio</span>
          </h2>
          <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
            Discover how D'Lian Group has transformed spaces and moments into immersive, 
            memorable experiences for leading brands and organizations worldwide.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-blue-600"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                    {project.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-blue-900 mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span 
                      key={techIndex}
                      className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <button className="text-blue-600 hover:text-blue-700 font-bold text-sm flex items-center group-hover:translate-x-2 transition-transform duration-200">
                  View Case Study
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white px-8 py-4 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Discuss Your Vision
          </button>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;