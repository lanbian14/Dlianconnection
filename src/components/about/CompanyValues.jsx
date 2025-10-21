const CompanyValues = () => {
  const values = [
    {
      icon: "💡",
      title: "Innovation",
      description: "We push the boundaries of what's possible, constantly exploring new technologies and creative approaches to solve complex challenges.",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: "🎨",
      title: "Creativity",
      description: "Every project is a unique canvas for artistic expression, where technical excellence meets creative vision to produce extraordinary results.",
      color: "from-cyan-500 to-cyan-600"
    },
    {
      icon: "✨",
      title: "Engagement",
      description: "We create experiences that captivate and inspire audiences, fostering meaningful connections between people and technology.",
      color: "from-blue-600 to-cyan-500"
    },
    {
      icon: "⭐",
      title: "Excellence",
      description: "Quality and attention to detail in every deliverable, ensuring that our solutions exceed expectations and set new industry standards.",
      color: "from-cyan-600 to-blue-500"
    },
    {
      icon: "🤝",
      title: "Collaboration",
      description: "Partnership-driven approach to bring visions to life, working closely with clients to understand and exceed their goals.",
      color: "from-blue-500 to-cyan-600"
    },
    {
      icon: "🌟",
      title: "Impact",
      description: "Creating solutions that make a lasting difference, transforming how people interact with spaces and technology in meaningful ways.",
      color: "from-cyan-500 to-blue-600"
    }
  ];

  return (
    <div className="mb-20">
      <div className="text-center mb-12">
        <h3 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Our Core Values</h3>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          These principles guide every decision we make and every project we deliver, 
          ensuring that our work consistently reflects our commitment to excellence and innovation.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {values.map((value, index) => (
          <div key={index} className="group">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-blue-600 h-full">
              <div className="text-center">
                <div className={`w-16 h-16 bg-gradient-to-r ${value.color} rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <span className="text-3xl">{value.icon}</span>
                </div>
                <h4 className="text-xl font-bold text-blue-900 mb-4">{value.title}</h4>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Values in Action */}
      <div className="mt-16 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-3xl p-8 md:p-12">
        <div className="text-center">
          <h4 className="text-2xl font-bold text-blue-900 mb-6">Values in Action</h4>
          <p className="text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed mb-8">
            Our values aren't just words on a page—they're the foundation of how we work, 
            how we treat our clients, and how we approach every challenge. From the initial 
            concept to final delivery, these principles ensure that every Connection D'Lian 
            project reflects our commitment to excellence and innovation.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h5 className="font-bold text-blue-900 mb-2">Client Partnership</h5>
              <p className="text-gray-600 text-sm">We work as an extension of your team, ensuring your vision is at the heart of every solution</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h5 className="font-bold text-blue-900 mb-2">Continuous Innovation</h5>
              <p className="text-gray-600 text-sm">We invest in research and development to stay ahead of industry trends and emerging technologies</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyValues;