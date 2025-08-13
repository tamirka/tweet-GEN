import React from 'react';
import { HeroSection } from './components/HeroSection';
import { FeaturesSection } from './components/FeaturesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { CTASection } from './components/CTASection';
import { Footer } from './components/Footer';
import Tool from './components/Tool';

const App: React.FC = () => {
  return (
    <div className="bg-zinc-900 text-zinc-100 font-sans antialiased overflow-x-hidden">
      {/* Background decorative gradients */}
      <div className="absolute top-0 left-0 -translate-x-1/4 -translate-y-1/2 w-96 h-96 bg-red-600/30 rounded-full blur-3xl -z-10 opacity-70"></div>
      <div className="absolute bottom-0 right-0 translate-x-1/4 translate-y-1/2 w-[40rem] h-[40rem] bg-rose-600/20 rounded-full blur-3xl -z-10 opacity-70"></div>

      <HeroSection />
      
      <main>
        <FeaturesSection />
        
        <section id="demo" className="py-20 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Try the Demo
              </h2>
              <p className="mt-4 text-lg leading-8 text-zinc-400 max-w-2xl mx-auto">
                No sign-up required. Just type a topic and let our AI craft viral content for you.
              </p>
            </div>
            <div className="mt-16">
                <div className="relative bg-zinc-800/50 backdrop-blur-sm border border-zinc-700 rounded-2xl shadow-2xl shadow-zinc-900/50 overflow-hidden p-1">
                    <Tool />
                </div>
            </div>
          </div>
        </section>

        <TestimonialsSection />
        <CTASection />
      </main>
      
      <Footer />
    </div>
  );
};

export default App;