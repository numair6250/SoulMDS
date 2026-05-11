import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Zap, Headset, Award, TrendingUp, Users, Activity, CreditCard } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const chartData = [
  { name: 'Jan', value: 4000 },
  { name: 'Feb', value: 3000 },
  { name: 'Mar', value: 5000 },
  { name: 'Apr', value: 4500 },
  { name: 'May', value: 6500 },
  { name: 'Jun', value: 8000 },
];

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[600px] h-[600px] bg-primary-soft/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-lavender rounded-full text-primary text-sm font-bold border border-primary/10 w-fit">
            <Zap size={16} />
            <span>Premium RCM & Healthcare IT Solutions</span>
          </div>

          <h1 className="text-5xl lg:text-7xl font-display font-black leading-[1.1] tracking-tight text-gray-900">
            Transform Your Healthcare <br />
            <span className="gradient-text">Revenue Cycle</span> With SoulMDS
          </h1>

          <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
            End-to-end medical billing, credentialing, virtual staffing, and healthcare growth solutions designed to maximize revenue and reduce operational stress.
          </p>

          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center gap-2 text-sm font-semibold text-gray-700 bg-white/50 border border-gray-100 px-3 py-1.5 rounded-lg">
              <ShieldCheck size={18} className="text-emerald-500" />
              <span>HIPAA Compliant</span>
            </div>
            <div className="flex items-center gap-2 text-sm font-semibold text-gray-700 bg-white/50 border border-gray-100 px-3 py-1.5 rounded-lg">
              <Award size={18} className="text-amber-500" />
              <span>Certified RCM Experts</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <button className="px-8 py-4 bg-primary text-white rounded-2xl font-bold text-lg shadow-xl shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-1 transition-all">
              Schedule Free Consultation
            </button>
            <button className="px-8 py-4 bg-white text-primary border-2 border-primary/10 rounded-2xl font-bold text-lg hover:bg-lavender transition-all">
              Get Free Audit
            </button>
          </div>
        </motion.div>

        {/* Right Dashboard Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="relative"
        >
          {/* Main Dashboard Card */}
          <div className="relative glass rounded-3xl p-8 shadow-2xl border border-white/50 backdrop-blur-xl group">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-lg font-bold text-gray-900">Revenue Analytics</h3>
                <p className="text-sm text-gray-500">Live claims performance</p>
              </div>
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
              </div>
            </div>

            <div className="h-64 mb-8">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6C4CF1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6C4CF1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#6C4CF1" 
                    strokeWidth={3} 
                    fillOpacity={1} 
                    fill="url(#colorVal)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-lavender/50 rounded-2xl border border-primary/10">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp size={18} className="text-primary" />
                  <span className="text-xs font-bold text-primary uppercase">Revenue</span>
                </div>
                <div className="text-2xl font-black text-gray-900">$142,500</div>
                <div className="text-xs text-emerald-600 font-bold">+24% from last month</div>
              </div>
              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <div className="flex items-center gap-2 mb-2">
                  <Activity size={18} className="text-primary" />
                  <span className="text-xs font-bold text-gray-400 uppercase">Claims</span>
                </div>
                <div className="text-2xl font-black text-gray-900">98.2%</div>
                <div className="text-xs text-gray-500 font-medium">Clean claim rate</div>
              </div>
            </div>
          </div>

          {/* Floating Elements */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -right-6 lg:-right-10 glass p-5 rounded-2xl shadow-xl flex items-center gap-4 border border-white/50"
          >
            <div className="w-12 h-12 bg-primary-soft rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary-soft/20">
              <Users size={24} />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase">Providers</p>
              <p className="text-lg font-black text-gray-900">500+</p>
            </div>
          </motion.div>

          <motion.div
             animate={{ y: [0, 15, 0] }}
             transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-10 -left-6 lg:-left-10 glass p-5 rounded-2xl shadow-xl flex items-center gap-4 border border-white/50"
          >
            <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center text-white">
              <CreditCard size={24} />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase">Paid Claims</p>
              <p className="text-lg font-black text-gray-900">42k+</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Stats Section Bottom of Hero */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mt-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10 border-y border-gray-100">
          {[
            { label: 'Collection Rate', value: '98%', suffix: '' },
            { label: 'Revenue Increase', value: '35', suffix: '%' },
            { label: 'Support Available', value: '24/7', suffix: '' },
            { label: 'Claims Processed', value: '1M', suffix: '+' },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="text-4xl lg:text-5xl font-black text-primary mb-2 group-hover:scale-110 transition-transform">
                {stat.value}{stat.suffix}
              </div>
              <div className="text-sm font-bold text-gray-500 uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
