import CompanyStoryHero from './about/CompanyStoryHero';
import MissionVisionSection from './about/MissionVisionSection';
import CompanyValues from './about/CompanyValues';
import CompanyStats from './about/CompanyStats';
import TechnologyApproach from './about/TechnologyApproach';

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CompanyStoryHero />
        <CompanyStats />
        <MissionVisionSection />
        <TechnologyApproach />
        <CompanyValues />
        
        <div className="text-center mt-16">
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white px-8 py-4 rounded-lg text-lg font-bold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Start Your Journey With Us
          </button>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;