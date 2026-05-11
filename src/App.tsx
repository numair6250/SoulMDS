import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustLogos, AboutSection } from './components/About';
import { ServicesGrid } from './components/ServicesGrid';
import { FeaturedSolutions, Specialties, Process, WhyChoose } from './components/StrategicSections';
import { AuditForm, Testimonials, MarketingTech } from './components/ConversionSections';
import { FAQ, BlogCareers, Footer } from './components/BottomSections';
import { motion } from 'motion/react';
import { MessageSquare, Phone } from 'lucide-react';

export default function App() {
  return (
    <div className="relative min-h-screen">
      <Navbar />
      
      <main>
        <Hero />
        <TrustLogos />
        <AboutSection />
        <ServicesGrid />
        <FeaturedSolutions />
        <Specialties />
        <Process />
        <WhyChoose />
        <AuditForm />
        <Testimonials />
        <MarketingTech />
        
        {/* Final CTA Section */}
        <section className="py-24 max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-linear-to-br from-primary to-primary-soft p-16 lg:p-24 rounded-[3rem] text-center text-white relative overflow-hidden shadow-2xl flex flex-col items-center gap-8"
          >
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent)] pointer-events-none" />
            
            <h2 className="text-4xl lg:text-7xl font-black leading-tight max-w-4xl relative z-10">
              Ready to Maximize Your <br /> <span className="opacity-50">Practice Revenue?</span>
            </h2>
            
            <p className="text-xl opacity-80 font-medium max-w-2xl relative z-10">
              Join 500+ healthcare providers who have transformed their back office with our premium RCM and credentialing solutions.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 relative z-10 w-full sm:w-auto">
              <button className="px-12 py-5 bg-white text-primary rounded-2xl font-black text-xl shadow-2xl shadow-black/10 hover:-translate-y-1 transition-all">
                Book Consultation
              </button>
              <button className="px-12 py-5 bg-primary-soft/30 backdrop-blur-md text-white border-2 border-white/20 rounded-2xl font-black text-xl hover:bg-white/10 transition-all">
                Start Free Audit
              </button>
            </div>
            
            {/* Animated particles placeholder effect */}
            <div className="absolute bottom-10 left-10 w-4 h-4 bg-white/20 rounded-full animate-ping" />
            <div className="absolute top-20 right-20 w-2 h-2 bg-white/20 rounded-full animate-pulse" />
          </motion.div>
        </section>

        <FAQ />
        <BlogCareers />
      </main>

      <Footer />

      {/* Sticky Floating CTA */}
      <div className="fixed bottom-8 right-8 z-40 flex flex-col gap-4">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-14 h-14 bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-2xl shadow-emerald-500/40"
        >
          <Phone size={24} />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center shadow-2xl shadow-primary/40"
        >
          <MessageSquare size={24} />
        </motion.button>
      </div>
    </div>
  );
}
