import React from 'react';
import { motion } from 'motion/react';
import { 
  BarChart4, BrainCircuit, ShieldCheck, Zap, Users2, 
  ArrowRight, HeartPulse, Brain, Microscope, Baby, 
  Syringe, Activity, Search, Settings, FileSearch, TrendingUp, Check
} from 'lucide-react';

export function FeaturedSolutions() {
  const solutions = [
    {
      title: "End-to-End RCM",
      desc: "Complete visibility and control over your financial ecosystem. We handle every step from patient registration to final payment collection.",
      icon: <BarChart4 size={32} />,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "AI-Assisted Workflow",
      desc: "Leveraging machine learning to predict denials before they happen and automate routine billing tasks with 99.9% accuracy.",
      icon: <BrainCircuit size={32} />,
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800",
      reverse: true
    },
    {
      title: "Virtual Offshore Staffing",
      desc: "Access highly skilled, HIPAA-trained virtual assistants at a fraction of local costs. Scale your team instantly without overhead.",
      icon: <Users2 size={32} />,
      image: "https://images.unsplash.com/photo-1600880212340-02d956eba3ad?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section id="solutions" className="py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-32">
        {solutions.map((sol, idx) => (
          <div key={sol.title} className={`flex flex-col ${sol.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-16 items-center`}>
            <motion.div 
              initial={{ opacity: 0, x: sol.reverse ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1 space-y-8"
            >
              <div className="w-16 h-16 bg-lavender rounded-2xl flex items-center justify-center text-primary shadow-sm">
                {sol.icon}
              </div>
              <h2 className="text-4xl lg:text-5xl font-black text-gray-900 leading-tight">{sol.title}</h2>
              <p className="text-lg text-gray-500 leading-relaxed max-w-xl">{sol.desc}</p>
              <ul className="space-y-4">
                {['HIPAA Secure Infrastructure', '24/7 Monitoring', 'Dedicated Account Executive'].map(item => (
                  <li key={item} className="flex items-center gap-3 text-gray-700 font-bold italic">
                    <Zap size={18} className="text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <button className="px-8 py-4 bg-gray-900 text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-primary transition-all group">
                Deep Dive into Solution
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="flex-1 relative"
            >
              <div className="absolute inset-0 bg-primary/10 rounded-[3rem] blur-3xl -z-10" />
              <img 
                src={sol.image} 
                alt={sol.title}
                className="w-full aspect-[4/3] object-cover rounded-[2.5rem] shadow-2xl border-4 border-white"
              />
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Specialties() {
  const specs = [
    { name: 'Physical Therapy', icon: HeartPulse },
    { name: 'Behavioral Health', icon: Brain },
    { name: 'Mental Health', icon: Microscope },
    { name: 'ABA Therapy', icon: Activity },
    { name: 'Chiropractic', icon: Settings },
    { name: 'Dental', icon: Search },
    { name: 'Cardiology', icon: Zap },
    { name: 'Dermatology', icon: Syringe },
    { name: 'Pediatrics', icon: Baby },
    { name: 'Urgent Care', icon: ShieldCheck },
  ];

  return (
    <section className="py-32 bg-primary text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-20">
          <h2 className="text-4xl lg:text-6xl font-black mb-6">Expertise Across <span className="opacity-50">Specialties</span></h2>
          <p className="text-lg opacity-70 max-w-2xl mx-auto italic font-medium">We don't do general billing. We master the nuances of your specific medical field.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {specs.map((spec, idx) => (
            <motion.div
              key={spec.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-white/10 backdrop-blur-sm border border-white/10 hover:bg-white hover:text-primary transition-all duration-300 text-center flex flex-col items-center group cursor-default"
            >
              <div className="mb-4 group-hover:scale-110 transition-transform">
                <spec.icon size={32} className="opacity-80 group-hover:opacity-100" />
              </div>
              <h4 className="font-bold text-sm uppercase tracking-widest">{spec.name}</h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  const steps = [
    { title: 'Free Consultation', desc: 'We dive deep into your current workflows and identify pain points.', icon: <Search /> },
    { title: 'Practice Analysis', desc: 'Our experts perform a data-driven audit of your revenue leaks.', icon: <FileSearch /> },
    { title: 'System Integration', desc: 'Seamlessly folding our tech into your existing EHR/EMR platforms.', icon: <Settings /> },
    { title: 'Revenue Optimization', desc: 'Continuous monitoring and aggressive denial management for maximum ROI.', icon: <TrendingUp /> },
  ];

  return (
    <section className="py-32 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-lavender rounded-full text-primary text-xs font-bold uppercase tracking-widest mb-6">
            The Roadmap to Growth
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-gray-900">How It <span className="text-primary italic">Works</span></h2>
        </div>

        <div className="relative">
          {/* Connector Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-linear-to-r from-transparent via-primary/20 to-transparent -translate-y-1/2 -z-10" />
          
          <div className="grid lg:grid-cols-4 gap-8">
            {steps.map((step, idx) => (
              <motion.div 
                key={step.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="glass p-10 rounded-[2.5rem] border border-white/50 shadow-lg text-center relative group"
              >
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-black italic shadow-lg shadow-primary/20">
                  {idx + 1}
                </div>
                <div className="w-16 h-16 bg-lavender rounded-2xl flex items-center justify-center text-primary mx-auto mb-6 group-hover:scale-110 transition-transform">
                  {React.cloneElement(step.icon as React.ReactElement, { size: 28 })}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhyChoose() {
  return (
    <section className="py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
             <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 rounded-full text-emerald-600 text-xs font-bold uppercase tracking-widest w-fit">
              The SoulMDS Difference
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 leading-tight">Why Leading Providers <br/> Choose SoulMDS?</h2>
            <div className="space-y-4">
              {[
                '98.5% Net Collection Rate',
                'Reduced Days in AR by Average 15 Days',
                'Certified Account Managers for every practice',
                'Transparent, Real-time Reporting Dashboard',
                'Full HIPAA/HITECH Compliance'
              ].map(item => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                    <Check size={14} strokeWidth={3} />
                  </div>
                  <span className="font-bold text-gray-700">{item}</span>
                </div>
              ))}
            </div>
            <button className="px-10 py-5 bg-primary text-white rounded-2xl font-black text-lg shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-1 transition-all">
              Compare Our Plans
            </button>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {[
              { label: 'Reimbursement Speed', value: '3x Faster', color: 'bg-primary' },
              { label: 'Denial Reduction', value: '94%', color: 'bg-indigo-500' },
              { label: 'Operational Costs', value: '-40%', color: 'bg-emerald-500' },
              { label: 'Client Retention', value: '99%', color: 'bg-amber-500' }
            ].map(card => (
              <div key={card.label} className={`${card.color} p-8 rounded-[2rem] shadow-xl text-white group hover:-translate-y-2 transition-all`}>
                <div className="text-3xl font-black mb-2">{card.value}</div>
                <div className="text-xs font-bold uppercase tracking-widest opacity-80">{card.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
