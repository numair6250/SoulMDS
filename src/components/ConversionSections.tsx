import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote, ArrowRight, CheckCircle, Globe, Search, BarChart, Smartphone, Laptop } from 'lucide-react';

export function AuditForm() {
  return (
    <section className="py-32 bg-lavender/50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary rounded-full text-white text-xs font-bold uppercase tracking-widest w-fit">
            Limited Time Offer
          </div>
          <h2 className="text-4xl lg:text-6xl font-black text-gray-900 leading-[1.1]">
            Get Your <span className="gradient-text italic">FREE</span> Revenue Cycle Audit
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
            Our experts will analyze your last 12 months of billing data to uncover hidden leaks and missed opportunities.
          </p>
          <div className="space-y-4">
             {['Dedicated Analysis', 'Risk Assessment', 'Competitive Benchmarking'].map(item => (
               <div key={item} className="flex items-center gap-3 text-gray-800 font-black italic">
                 <CheckCircle size={20} className="text-primary" />
                 <span>{item}</span>
               </div>
             ))}
          </div>
          <div className="bg-white/50 p-6 rounded-2xl border border-white inline-block">
             <p className="text-sm font-bold text-primary italic">"Our free audit saved a PT clinic $150k in annual leakages."</p>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass p-10 rounded-[2.5rem] shadow-2xl border border-white"
        >
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">Name</label>
              <input type="text" className="w-full bg-white/50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium" placeholder="John Doe" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">Practice Name</label>
              <input type="text" className="w-full bg-white/50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium" placeholder="Ex: Wellness Clinic" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">Specialty</label>
              <select className="w-full bg-white/50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium">
                <option>Physical Therapy</option>
                <option>Mental Health</option>
                <option>Dermatology</option>
                <option>Other</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">Email Address</label>
              <input type="email" className="w-full bg-white/50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium" placeholder="john@practice.com" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">Phone</label>
              <input type="tel" className="w-full bg-white/50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium" placeholder="(555) 000-0000" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">Monthly Revenue</label>
              <input type="text" className="w-full bg-white/50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium" placeholder="Ex: $50k - $100k" />
            </div>
            <div className="md:col-span-2 space-y-2">
              <label className="text-sm font-bold text-gray-700">Message (Optional)</label>
              <textarea rows={3} className="w-full bg-white/50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium" placeholder="Tell us about your billing challenges..."></textarea>
            </div>
            <button className="md:col-span-2 w-full py-5 bg-primary text-white rounded-2xl font-black text-lg shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-1 transition-all">
              Claim My Free Audit Now
            </button>
            <p className="md:col-span-2 text-center text-xs text-gray-400 font-bold italic">Only 12 audits available this month. 4 left.</p>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

export function Testimonials() {
  const reviews = [
    { name: 'Dr. Sarah Wilson', role: 'Owner, PT Plus', content: 'SoulMDS transformed our back office. Our collection rate jumped from 82% to 98% in just three months. They are true partners.', revenue: '+35%' },
    { name: 'Marcus Chen', role: 'COO, HealthFirst Group', content: 'The credentialing team is second to none. We expanded to 4 new states in record time thanks to their systematic approach.', revenue: '4 States' },
    { name: 'Dr. Elena Rodriguez', role: 'Internal Medicine', content: 'Finally, a billing company that acts like a technology company. Their real-time dashboard is addictive and transparent.', revenue: '+24% Rev' },
  ];

  return (
    <section id="testimonials" className="py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-4xl lg:text-6xl font-black text-gray-900 leading-tight">Stories of <span className="text-primary">Success</span></h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">Don’t just take our word for it—listen to the providers who scaled their practices with SoulMDS.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <motion.div
              key={rev.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm relative group hover:shadow-2xl transition-all duration-500"
            >
              <div className="absolute top-0 right-10 -translate-y-1/2 bg-primary text-white px-4 py-2 rounded-full font-black text-xs italic shadow-lg shadow-primary/20">
                {rev.revenue} Growth
              </div>
              <div className="flex gap-1 text-amber-400 mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
              </div>
              <p className="text-lg text-gray-700 font-medium italic leading-relaxed mb-8 relative">
                <Quote className="absolute -top-4 -left-4 text-primary opacity-10" size={48} />
                "{rev.content}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-lavender rounded-full flex items-center justify-center text-primary font-bold">
                  {rev.name[0]}
                </div>
                <div>
                  <h4 className="font-black text-gray-900">{rev.name}</h4>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{rev.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MarketingTech() {
  const features = [
    { title: 'Healthcare Web Design', icon: Laptop, desc: 'Beautiful, HIPAA-compliant patient experiences that convert.' },
    { title: 'Local Search Hero', icon: Search, desc: 'Dominating "medical billing" and "specialty" keywords in your area.' },
    { title: 'Brand Architecture', icon: Globe, desc: 'Positioning your practice as the premium choice for patients.' },
    { title: 'Data Dashboards', icon: BarChart, desc: 'Real-time marketing ROI tracking for every dollar spent.' },
  ];

  return (
    <section className="py-32 bg-gray-900 text-white rounded-[4rem] mx-6 lg:mx-12 my-20 overflow-hidden relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,#6C4CF120,transparent)]" />
      
      <div className="max-w-7xl mx-auto px-10 lg:px-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 rounded-full text-primary-soft text-xs font-bold uppercase tracking-widest">
              Digital Growth Engine
            </div>
            <h2 className="text-4xl lg:text-6xl font-black leading-tight">Beyond Billing. <br/> <span className="text-primary-soft">Total Growth.</span></h2>
            <p className="text-lg opacity-60 leading-relaxed max-w-xl">
              We don’t just manage your money—we help you make more of it. Our healthcare marketing experts use enterprise-level tech to fill your schedule.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {features.map((f, idx) => (
                <div key={f.title} className="space-y-3 p-6 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                  <div className="w-10 h-10 bg-primary/20 flex items-center justify-center rounded-xl text-primary-soft">
                    <f.icon size={20} />
                  </div>
                  <h4 className="font-bold text-white">{f.title}</h4>
                  <p className="text-xs opacity-50 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="hidden lg:block relative"
          >
             <div className="glass p-4 rounded-3xl shadow-2xl border-white/10 relative overflow-hidden">
                <div className="bg-gray-800 rounded-2xl p-6 aspect-video flex items-center justify-center relative">
                   <div className="absolute top-4 left-4 flex gap-1.5">
                     <div className="w-3 h-3 rounded-full bg-red-500/50" />
                     <div className="w-3 h-3 rounded-full bg-amber-500/50" />
                     <div className="w-3 h-3 rounded-full bg-emerald-500/50" />
                   </div>
                   <div className="text-center space-y-4">
                      <Smartphone size={48} className="mx-auto text-primary opacity-50" />
                      <div className="space-y-1">
                        <div className="h-2 w-32 bg-white/10 rounded-full mx-auto" />
                        <div className="h-2 w-24 bg-white/5 rounded-full mx-auto" />
                      </div>
                   </div>
                </div>
             </div>
             
             <div className="absolute -bottom-10 -left-10 glass p-6 rounded-2xl border-white/10 shadow-2xl w-64 animate-bounce-slow">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] font-bold opacity-50 uppercase">New Leads</span>
                  <div className="h-4 w-4 bg-emerald-500 rounded-full" />
                </div>
                <div className="space-y-2">
                   <div className="h-1.5 w-full bg-primary/20 rounded-full" />
                   <div className="h-1.5 w-3/4 bg-primary/20 rounded-full" />
                </div>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
