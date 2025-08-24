import React from 'react';

const About = () => {
  return (
    <div className="relative min-h-screen text-gray-900">
      {/* Background with wave effect */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white via-purple-300 to-purple-800 z-0" />
      
      <div className="relative z-10 text-center py-16">
        <h1 className="text-5xl font-bold text-[rgb(130,45,127)]">"Join and be a 
          SweetGuardian with us!"</h1>
      </div>
      
      <header className="text-white text-center py-12">
        <h1 className="text-4xl font-bold">About Sweetvigil</h1>
        <p className="mt-2 text-lg">Your Smart Companion for Diabetes Management</p>
      </header>

      <section className="container mx-auto py-12 px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-semibold mb-4">Our Mission</h2>
            <p className="text-lg leading-relaxed">
              Sweetvigil is dedicated to empowering individuals with diabetes by providing an intuitive, AI-driven platform for monitoring blood sugar levels. We believe in making diabetes management smarter, easier, and more accessible.
            </p>
          </div>
          <img src="https://source.unsplash.com/500x300/?health,technology" alt="Health Tech" className="rounded-lg shadow-lg" />
        </div>
      </section>

      {/* Goal Section */}
      <section className="bg-purple-800 text-white text-center py-16">
        <h2 className="text-4xl font-bold">Our Goal</h2>
        <div className="flex justify-center mt-6">
          <img src="/goal-icon.png" alt="Target Icon" className="w-24 h-24" />
        </div>
        <p className="mt-4 text-lg max-w-3xl mx-auto">
          Our goal is to provide a revolutionary tool that helps individuals manage their diabetes effectively, ensuring a healthier lifestyle through smart monitoring and AI-powered insights.
        </p>
      </section>

      <footer className="bg-gray-900 text-white text-center py-6 mt-12">
        <p>&copy; 2025 Sweetvigil. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default About;
