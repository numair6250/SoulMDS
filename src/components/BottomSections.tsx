import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ArrowRight, Instagram, Linkedin, Twitter, Facebook, Sparkles, Mail, Phone, MapPin } from 'lucide-react';

export function FAQ() {
  const faqs = [
    { q: "How long does the provider onboarding take?", a: "Typically, we can have your practice integrated and start claims processing within 7-14 business days, depending on your current EHR configuration." },
    { q: "Are your virtual assistants HIPAA-certified?", a: "Every single SoulMDS team member undergoes rigorous, ongoing HIPAA and HITECH compliance training and certification before handling any patient data." },
    { q: "Which specialties do you support?", a: "While we have deep expertise in Physical Therapy, Mental Health, and ABA Therapy, we support over 25+ medical specialties with dedicated billing teams for each." },
    { q: "How do you handle denied claims?", a: "We have an aggressive 24-hour denial turnaround policy. Our team performs a root-cause analysis on every denial and resubmits with 99% accuracy." },
    { q: "What is your pricing model?", a: "We offer flexible models including a percentage of collections, flat-fee per claim, or subscription-based staffing. Contact us for a tailored quote." },
  ];

  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-32 max-w-4xl mx-auto px-6">
      <div className="text-center mb-20">
        <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-6">Common <span className="text-primary italic">Questions</span></h2>
        <p className="text-gray-500 font-medium italic">Everything you need to know about scaling with SoulMDS.</p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <div key={idx} className="glass rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <button
              onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              className="w-full p-6 text-left flex justify-between items-center group"
            >
              <span className="font-bold text-gray-900 group-hover:text-primary transition-colors">{faq.q}</span>
              <ChevronDown className={`text-primary transition-transform ${openIdx === idx ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {openIdx === idx && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-6 pb-6"
                >
                  <p className="text-gray-500 text-sm leading-relaxed border-t border-gray-100 pt-4 italic font-medium">{faq.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}

export function BlogCareers() {
  const posts = [
    { title: 'The Future of RCM in 2026', category: 'Insights', date: 'May 10', image: 'https://images.unsplash.com/photo-1576091160550-2173bdb999ef?auto=format&fit=crop&q=80&w=400' },
    { title: '5 Tips to Reduce Denial Rates', category: 'billing', date: 'May 08', image: 'https://images.unsplash.com/photo-1554224155-1e43c5b8d29b?auto=format&fit=crop&q=80&w=400' },
  ];

  return (
    <section id="blog" className="py-32 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-20">
        <div className="space-y-12">
           <div className="flex justify-between items-end">
              <div>
                 <h2 className="text-4xl font-black text-gray-900">Latest <span className="text-primary italic">Insights</span></h2>
                 <p className="text-gray-500 font-bold mt-2 italic">Educational resources for providers.</p>
              </div>
              <button className="text-primary font-black text-sm uppercase tracking-widest flex items-center gap-2 group">
                 <span>View Blog</span>
                 <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
           </div>
           
           <div className="grid sm:grid-cols-2 gap-8">
              {posts.map(post => (
                <div key={post.title} className="group cursor-pointer">
                   <div className="aspect-[4/3] rounded-3xl overflow-hidden mb-6 relative">
                      <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-black text-primary uppercase tracking-widest">{post.category}</div>
                   </div>
                   <h4 className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors leading-tight mb-2">{post.title}</h4>
                   <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">{post.date} • 5 min read</p>
                </div>
              ))}
           </div>
        </div>

        <div className="bg-primary rounded-[3rem] p-12 text-white relative overflow-hidden flex flex-col justify-between" id="careers">
           <div className="absolute top-0 right-0 p-12 opacity-10 rotate-12 scale-150">
              <Sparkles size={160} />
           </div>
           <div className="relative z-10 space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-white text-xs font-bold uppercase tracking-widest">
                 Careers at SoulMDS
              </div>
              <h2 className="text-5xl font-black leading-tight">Join the <br/> Revolution.</h2>
              <p className="text-lg opacity-80 leading-relaxed max-w-sm">We're always looking for talented billing specialists, developers, and healthcare experts to join our global team.</p>
           </div>
           <div className="relative z-10 mt-12 grid grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                 <div className="text-2xl font-black mb-1">12+</div>
                 <div className="text-[10px] font-bold uppercase tracking-widest opacity-60">Open Roles</div>
              </div>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                 <div className="text-2xl font-black mb-1">Global</div>
                 <div className="text-[10px] font-bold uppercase tracking-widest opacity-60">Culture</div>
              </div>
              <button className="col-span-2 py-5 bg-white text-primary rounded-2xl font-black text-lg shadow-xl shadow-white/10 hover:shadow-white/20 hover:-translate-y-1 transition-all">
                 Explore Careers
              </button>
           </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="pt-32 pb-12 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 mb-24">
          <div className="col-span-2 space-y-8">
            <div className="flex items-center gap-2 group cursor-pointer w-fit">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white">
                <Sparkles size={24} />
              </div>
              <span className="text-2xl font-display font-bold tracking-tight text-gray-900">
                Soul<span className="text-primary">MDS</span>
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs italic font-medium">
              Revolutionizing the healthcare backend with cutting-edge RCM, virtual staffing, and HIPAA-secure IT solutions.
            </p>
            <div className="flex flex-col gap-4 text-sm font-bold text-gray-700 italic">
               <div className="flex items-center gap-2">
                 <Mail size={16} className="text-primary" />
                 <span>contact@soulmds.com</span>
               </div>
               <div className="flex items-center gap-2">
                 <Phone size={16} className="text-primary" />
                 <span>+1 (888) SOUL-MDS</span>
               </div>
               <div className="flex items-center gap-2">
                 <MapPin size={16} className="text-primary" />
                 <span>Healthcare Tech Circle, DE 19808</span>
               </div>
            </div>
          </div>

          <div className="space-y-6">
            <h5 className="font-black text-gray-900 uppercase tracking-widest text-xs">Solutions</h5>
            <ul className="space-y-4 text-sm text-gray-400 font-bold italic">
              <li className="hover:text-primary cursor-pointer transition-colors">Medical Billing</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Credentialing</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Virtual Staffing</li>
              <li className="hover:text-primary cursor-pointer transition-colors">IT Consulting</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Revenue Audit</li>
            </ul>
          </div>

          <div className="space-y-6">
            <h5 className="font-black text-gray-900 uppercase tracking-widest text-xs">Company</h5>
            <ul className="space-y-4 text-sm text-gray-400 font-bold italic">
              <li className="hover:text-primary cursor-pointer transition-colors">About Us</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Our Team</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Careers</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Contact</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Newsroom</li>
            </ul>
          </div>

          <div className="col-span-2 space-y-8">
             <h5 className="font-black text-gray-900 uppercase tracking-widest text-xs">Join our insights</h5>
             <div className="flex gap-2 p-2 bg-gray-50 rounded-2xl border border-gray-100">
                <input type="text" placeholder="Email address" className="bg-transparent px-4 flex-1 outline-none text-sm font-medium" />
                <button className="p-3 bg-primary text-white rounded-xl shadow-lg shadow-primary/20">
                   <ArrowRight size={18} />
                </button>
             </div>
             <div className="flex gap-4">
               {[Twitter, Linkedin, Instagram, Facebook].map((Icon, i) => (
                 <a key={i} href="#" className="w-10 h-10 bg-lavender flex items-center justify-center rounded-xl text-primary hover:bg-primary hover:text-white transition-all shadow-sm">
                   <Icon size={20} />
                 </a>
               ))}
             </div>
          </div>
        </div>

        <div className="pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
           <p className="text-xs text-gray-400 font-bold uppercase tracking-widest italic">© 2026 SoulMDS Healthcare IT. All Rights Reserved.</p>
           <div className="flex gap-8 text-xs text-gray-400 font-bold uppercase tracking-widest">
              <span className="cursor-pointer hover:text-primary transition-colors">Privacy Policy</span>
              <span className="cursor-pointer hover:text-primary transition-colors">Terms of Service</span>
              <div className="flex items-center gap-2 text-emerald-500 italic">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span>HIPAA COMPLIANT SITE</span>
              </div>
           </div>
        </div>
      </div>
    </footer>
  );
}
