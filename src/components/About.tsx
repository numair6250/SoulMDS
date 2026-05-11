import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, TrendingUp, Users, Shield, Globe2 } from 'lucide-react';

const stats = [
  { label: 'Claims Processed', value: '1.2M+', icon: CheckCircle2 },
  { label: 'Revenue Generated', value: '$850M+', icon: TrendingUp },
  { label: 'Providers Served', value: '500+', icon: Users },
  { label: 'States Covered', value: '45+', icon: Globe2 },
];

export function TrustLogos() {
  return (
    <section className="py-20 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <p className="text-primary font-bold uppercase tracking-widest text-xs mb-4">Trusted by Industry Leaders</p>
          <div className="flex flex-wrap justify-center items-center gap-12 lg:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
             {/* Using text logos for placeholder variety */}
             {['HEALTHSYNC', 'MEDPRO', 'CLINICORE', 'REVENUEMAX', 'CARELINK'].map(logo => (
               <span key={logo} className="text-2xl font-display font-black tracking-tighter text-gray-400">{logo}</span>
             ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { label: 'Claims Processed', value: '1.2M+', icon: CheckCircle2, color: 'text-primary' },
            { label: 'Revenue Generated', value: '$850M+', icon: TrendingUp, color: 'text-emerald-500' },
            { label: 'Providers Served', value: '500+', icon: Users, color: 'text-amber-500' },
            { label: 'States Covered', value: '45+', icon: Globe2, color: 'text-blue-500' },
          ].map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="glass p-8 rounded-3xl text-center group hover:shadow-xl transition-all"
            >
              <div className={`${item.color} mb-4 flex justify-center group-hover:scale-110 transition-transform`}>
                <item.icon size={40} strokeWidth={1.5} />
              </div>
              <div className="text-3xl font-black text-gray-900 mb-1">{item.value}</div>
              <div className="text-sm font-bold text-gray-500 uppercase tracking-wide">{item.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute -top-10 -left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10" />
          <div className="relative rounded-3xl overflow-hidden glass p-4 shadow-2xl border border-white/50">
             <div className="aspect-square bg-linear-to-br from-primary to-primary-soft rounded-2xl flex items-center justify-center p-12 text-white">
               <Shield size={160} strokeWidth={1} className="opacity-20 absolute" />
               <div className="relative text-center">
                  <h3 className="text-4xl font-black mb-4">HIPAA <br/> FOCUSED</h3>
                  <p className="text-lg opacity-90 font-medium leading-relaxed">
                    Security isn't just a feature, it's our foundation. Your patient data is guarded with enterprise-grade encryption and strict compliance protocols.
                  </p>
               </div>
             </div>
          </div>
          
          <div className="absolute -bottom-8 -right-8 glass p-6 rounded-2xl shadow-xl max-w-[240px] border border-white/50">
             <div className="flex items-center gap-3 mb-3">
               <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center text-white">
                 <CheckCircle2 size={20} />
               </div>
               <span className="font-bold text-gray-900 text-sm italic">Innovation First</span>
             </div>
             <p className="text-xs text-gray-500 leading-relaxed font-medium">
               We use AI and modern tech to automate repetitive tasks, so you can focus on patient care.
             </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-lavender rounded-full text-primary text-xs font-bold uppercase tracking-widest w-fit">
            Our Mission & Vision
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-gray-900 leading-tight">
            Healthcare Innovation <br/> <span className="text-primary italic">Reimagined</span>
          </h2>
          
          <div className="space-y-6">
            <p className="text-lg text-gray-600 leading-relaxed">
              At SoulMDS, we bridge the gap between complex healthcare administration and efficient clinical delivery. Our goal is to empower providers with tools and intelligence that turn operational friction into growth.
            </p>
            
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="space-y-3">
                <h4 className="font-black text-gray-900 flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  Mission
                </h4>
                <p className="text-sm text-gray-500 leading-relaxed">To optimize every financial touchpoint in the provider workflow through technology and expertise.</p>
              </div>
              <div className="space-y-3">
                <h4 className="font-black text-gray-900 flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  Vision
                </h4>
                <p className="text-sm text-gray-500 leading-relaxed">To become the global standard for seamless, automated, and secure healthcare revenue management.</p>
              </div>
            </div>
          </div>

          <div className="flex gap-12 mt-4 pt-10 border-t border-gray-100">
             <div>
               <div className="text-3xl font-black text-gray-900">15+</div>
               <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Years Exp.</div>
             </div>
             <div>
               <div className="text-3xl font-black text-gray-900">100%</div>
               <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Compliant</div>
             </div>
             <div>
               <div className="text-3xl font-black text-gray-900">24h</div>
               <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Turnaround</div>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
