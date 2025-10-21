const CompanyStoryHero = () => {
  return (
    <div className="text-center mb-20">
      <div className="mb-8">
        <span className="inline-block px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold mb-4">
          Our Story
        </span>
        <h2 className="text-4xl md:text-6xl font-bold text-blue-900 mb-6">
          Where <span className="text-blue-600">AI Meets</span> Experience
        </h2>
      </div>
      
      <div className="max-w-4xl mx-auto">
        <p className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-8">
          Connection D'Lian was born from a simple yet powerful vision: to bridge the gap between 
          artificial intelligence and human experience, creating moments that are not just interactive, 
          but truly transformative.
        </p>
        
        <div className="bg-white rounded-2xl p-8 shadow-lg border-l-4 border-blue-600">
          <blockquote className="text-lg text-gray-800 italic leading-relaxed">
            "In a world where technology often distances us from authentic experiences, 
            we chose to use it as a bridge to deeper connections. Every project we create 
            is designed to bring people closer together through the magic of innovation."
          </blockquote>
          <cite className="block mt-4 text-blue-600 font-semibold">
            — Connection D'Lian Founding Team
          </cite>
        </div>
      </div>
    </div>
  );
};

export default CompanyStoryHero;