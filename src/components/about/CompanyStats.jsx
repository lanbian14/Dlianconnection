const CompanyStats = () => {
  const stats = [
    { 
      number: "250+", 
      label: "Projects Delivered",
      description: "Successful implementations across diverse industries"
    },
    { 
      number: "85+", 
      label: "Happy Clients",
      description: "Long-term partnerships built on trust and results"
    },
    { 
      number: "5+", 
      label: "Years of Innovation",
      description: "Continuous growth and technological advancement"
    },
    { 
      number: "40+", 
      label: "Team Members",
      description: "Diverse experts in AI, design, and technology"
    }
  ];

  const achievements = [
    {
      title: "Industry Awards",
      count: "12+",
      icon: "🏆"
    },
    {
      title: "Patents Filed",
      count: "8",
      icon: "💡"
    },
    {
      title: "Countries Served",
      count: "15+",
      icon: "🌍"
    },
    {
      title: "Client Retention",
      count: "95%",
      icon: "🤝"
    }
  ];

  return (
    <div className="mb-20">
      {/* Main Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
        {stats.map((stat, index) => (
          <div key={index} className="text-center group">
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2 group-hover:scale-110 transition-transform duration-300">
                {stat.number}
              </div>
              <div className="text-gray-900 font-semibold mb-2">
                {stat.label}
              </div>
              <div className="text-gray-600 text-sm leading-relaxed">
                {stat.description}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Achievements */}
      <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-blue-900 mb-4">Our Achievements</h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Recognition and milestones that reflect our commitment to excellence and innovation
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl mb-3">{achievement.icon}</div>
              <div className="text-2xl font-bold text-blue-600 mb-1">{achievement.count}</div>
              <div className="text-gray-700 font-medium text-sm">{achievement.title}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompanyStats;