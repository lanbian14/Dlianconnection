const TechnologyApproach = () => {
  const technologies = [
    {
      category: "Artificial Intelligence",
      icon: "🧠",
      technologies: ["Machine Learning", "Computer Vision", "Natural Language Processing", "Predictive Analytics"],
      description: "Leveraging cutting-edge AI to create intelligent, responsive experiences"
    },
    {
      category: "Immersive Technologies",
      icon: "🥽",
      technologies: ["Virtual Reality", "Augmented Reality", "Mixed Reality", "360° Experiences"],
      description: "Creating immersive worlds that blur the line between digital and physical"
    },
    {
      category: "Interactive Systems",
      icon: "⚡",
      technologies: ["Motion Tracking", "Gesture Recognition", "Voice Control", "IoT Integration"],
      description: "Building intuitive interfaces that respond naturally to human interaction"
    },
    {
      category: "Creative Technologies",
      icon: "🎨",
      technologies: ["Real-time Rendering", "Procedural Generation", "Dynamic Content", "Adaptive Storytelling"],
      description: "Combining artistic vision with technical innovation for unique experiences"
    }
  ];

  return (
    <div className="mb-20">
      <div className="text-center mb-16">
        <h3 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Our Technology Approach</h3>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          We combine the latest in AI innovation with proven development methodologies to deliver 
          experiences that are not just technically advanced, but truly transformative.
        </p>
      </div>

      {/* Technology Stack */}
      <div className="mb-16">
        <h4 className="text-2xl font-bold text-blue-900 text-center mb-12">Technology Stack</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {technologies.map((tech, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex items-start mb-6">
                <div className="text-4xl mr-4">{tech.icon}</div>
                <div>
                  <h5 className="text-xl font-bold text-blue-900 mb-2">{tech.category}</h5>
                  <p className="text-gray-600 leading-relaxed">{tech.description}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {tech.technologies.map((item, idx) => (
                  <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Innovation Focus */}
      <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-3xl p-8 md:p-12">
        <div className="text-center">
          <div className="bg-white rounded-xl p-8 shadow-md max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full flex items-center justify-center mr-4">
                <span className="text-white text-2xl">⚡</span>
              </div>
              <h5 className="text-2xl font-bold text-blue-900">Continuous Innovation</h5>
            </div>
            <p className="text-gray-600 leading-relaxed text-lg">
              We stay at the forefront of technology through continuous research, experimentation, 
              and collaboration with leading institutions and technology partners worldwide. Our commitment 
              to innovation ensures that every solution we deliver incorporates the latest advancements 
              in AI and interactive technology.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechnologyApproach;