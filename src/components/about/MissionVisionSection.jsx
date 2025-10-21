const MissionVisionSection = () => {
  return (
    <div className="mb-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Mission */}
        <div className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-3xl p-8 md:p-10 shadow-xl text-white">
          <div className="text-center">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-3xl">🎯</span>
            </div>
            <h3 className="text-3xl font-bold mb-6">Our Mission</h3>
            <blockquote className="text-xl leading-relaxed mb-6 italic">
              "To transform spaces and moments into immersive, memorable experiences through 
              the seamless integration of AI innovation and interactive technology."
            </blockquote>
            <p className="text-lg leading-relaxed opacity-90">
              We believe that technology should enhance human connection, not replace it. 
              Every project we undertake is designed to bring people together, create lasting memories, 
              and push the boundaries of what's possible in experiential design.
            </p>
          </div>
        </div>

        {/* Vision */}
        <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border-2 border-blue-100">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-3xl">🔮</span>
            </div>
            <h3 className="text-3xl font-bold text-blue-900 mb-6">Our Vision</h3>
            <blockquote className="text-xl leading-relaxed mb-6 italic text-gray-800">
              "To be the global leader in AI-powered experiential design, setting the standard 
              for how technology and creativity converge to create extraordinary moments."
            </blockquote>
            <p className="text-lg leading-relaxed text-gray-700">
              We envision a future where every space tells a story, every interaction sparks wonder, 
              and every experience leaves a lasting impact. Through our innovative approach, 
              we're not just creating projects—we're crafting the future of human-technology interaction.
            </p>
          </div>
        </div>
      </div>

      {/* Approach */}
      <div className="mt-12 bg-gray-100 rounded-3xl p-8 md:p-10">
        <div className="text-center max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold text-blue-900 mb-6">Our Unique Approach</h3>
          <p className="text-lg text-gray-700 leading-relaxed mb-8">
            What sets Connection D'Lian apart is our holistic approach to experiential design. 
            We don't just implement technology—we craft narratives, build emotional connections, 
            and create experiences that resonate long after the moment has passed.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-3xl mb-4">🧠</div>
              <h4 className="font-bold text-blue-900 mb-2">AI-First Thinking</h4>
              <p className="text-gray-600 text-sm">Leveraging artificial intelligence to create smarter, more responsive experiences</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-3xl mb-4">🎨</div>
              <h4 className="font-bold text-blue-900 mb-2">Creative Excellence</h4>
              <p className="text-gray-600 text-sm">Balancing technical innovation with artistic vision and creative storytelling</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-3xl mb-4">👥</div>
              <h4 className="font-bold text-blue-900 mb-2">Human-Centered Design</h4>
              <p className="text-gray-600 text-sm">Putting people at the heart of every technological solution we create</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MissionVisionSection;