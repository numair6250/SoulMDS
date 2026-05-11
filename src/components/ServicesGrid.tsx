import React from 'react';
import { motion } from 'motion/react';
import { 
  Stethoscope, Receipt, Users, BadgeCheck, FileText, Code2, 
  ClipboardCheck, PenTool, Wallet, Building2, Globe, Search, 
  BarChart3, ShieldAlert, History, UserCheck, Lock, Activity, 
  HeartHandshake, ChevronRight, Zap
} from 'lucide-react';

const services = [
  { title: 'Medical Billing', icon: Receipt, desc: 'Maximize collections with our clean-claims first approach and expert follow-up.' },
  { title: 'Revenue Cycle Mgmt', icon: BarChart3, desc: 'End-to-end management of your financial health from intake to payment.' },
  { title: 'Virtual Assistant', icon: Users, desc: 'Highly trained offshore medical assistants to handle your admin tasks 24/7.' },
  { title: 'Credentialing', icon: BadgeCheck, desc: 'Stress-free provider enrollment and maintenance across all major insurance panels.' },
  { title: 'State Licensing', icon: Building2, desc: 'Fast-track your multi-state expansion with our experienced licensing team.' },
  { title: 'Medical Coding', icon: Code2, desc: 'Certified AAPC/AHIMA coders ensuring ICD-10, CPT, and HCPCS accuracy.' },
  { title: 'VOB & Authorization', icon: ClipboardCheck, desc: 'Real-time insurance verification and prior-authorization management.' },
  { title: 'Medical Scribing', icon: PenTool, desc: 'Real-time clinical documentation so you can focus entirely on your patients.' },
  { title: 'Provider Payroll', icon: Wallet, desc: 'Compliant, timely, and automated payroll systems for healthcare groups.' },
  { title: 'Business Registration', icon: Globe, desc: 'Turnkey solutions for setting up new practices and LLC formations.' },
  { title: 'Web Development', icon: Stethoscope, desc: 'Premium, HIPAA-compliant patient portals and high-converting websites.' },
  { title: 'SEO & Marketing', icon: Search, desc: 'Dominating local search and acquiring new patients for your practice.' },
  { title: 'Free Audits', icon: Activity, desc: 'Diagnostic analysis of your current billing cycle to find hidden revenue leaks.' },
  { title: 'Denial Management', icon: ShieldAlert, desc: 'Aggressive appeal strategies and root-cause analysis to stop denials.' },
  { title: 'AR Follow-Up', icon: History, desc: 'Systematic pursuit of aging accounts to ensure no dollar is left behind.' },
  { title: 'Patient Billing', icon: UserCheck, desc: 'Compassionate and professional patient statement and collection services.' },
  { title: 'Insurance Verification', icon: Lock, desc: 'Rigorous eligibility checks before services are even rendered.' },
  { title: 'Provider Enrollment', icon: HeartHandshake, desc: 'Streamlined onboarding for new clinicians into your health group.' },
  { title: 'Compliance Mgmt', icon: ShieldAlert, desc: 'Internal audits and HIPAA training to protect your practice reputation.' },
  { title: 'Health Consulting', icon: Zap, desc: 'Strategic advisory for scaling operations and improving clinical efficiency.' },
];

export function ServicesGrid() {
  return (
    <section id="services" className="py-32 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col items-center text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-lavender rounded-full text-primary text-xs font-bold uppercase tracking-widest mb-6">
            Our Expertise
          </div>
          <h2 className="text-4xl lg:text-6xl font-black text-gray-900 mb-6 max-w-3xl leading-tight">
            Comprehensive <span className="text-primary italic">Health-Tech</span> Services
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl leading-relaxed">
            From back-office operations to growth marketing, we provide every tool your medical practice needs to succeed in a digital-first world.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: (idx % 4) * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-primary/15 transition-all duration-500 hover:-translate-y-2"
            >
              <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <ChevronRight className="text-primary" size={20} />
              </div>

              <div className="w-14 h-14 bg-lavender rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm">
                <service.icon size={28} strokeWidth={1.5} />
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              
              <p className="text-sm text-gray-500 leading-relaxed mb-6">
                {service.desc}
              </p>

              <button className="text-xs font-black text-primary uppercase tracking-widest flex items-center gap-1 group/btn">
                <span>Learn More</span>
                <ChevronRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
              </button>
              
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-primary group-hover:w-full transition-all duration-500 rounded-b-3xl" />
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
           <button className="px-10 py-5 bg-primary text-white rounded-full font-bold text-lg shadow-xl shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-1 transition-all">
             View All Solutions
           </button>
        </div>
      </div>
    </section>
  );
}
