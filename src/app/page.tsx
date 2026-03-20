"use client";

import { motion } from 'framer-motion';
import { ArrowRight, Mail, Phone, MapPin, ChevronDown, Award, Globe, ShieldCheck } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import ParticleBackground from '@/components/ParticleBackground';

const fadeUpParams = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-2xl font-black text-slate-900 tracking-tight">MEDO<span className="text-[#00c9a7]">VATE</span></span>
            <span className="text-[10px] uppercase font-semibold text-slate-500 tracking-widest leading-none">Developing Innovation</span>
          </div>
          <div className="hidden md:flex items-center gap-8 font-medium text-sm text-slate-600">
            <a href="#home" className="hover:text-[#00c9a7] transition-colors">Home</a>
            <a href="#about" className="hover:text-[#00c9a7] transition-colors flex items-center gap-1">About <ChevronDown size={14}/></a>
            <a href="#pipeline" className="hover:text-[#00c9a7] transition-colors">Innovation</a>
            <a href="#products" className="hover:text-[#00c9a7] transition-colors flex items-center gap-1">Products <ChevronDown size={14}/></a>
            <a href="#news" className="hover:text-[#00c9a7] transition-colors">News</a>
            <a href="#contact" className="px-5 py-2.5 bg-[#00c9a7] text-white rounded-full hover:bg-[#00a68a] hover:shadow-lg transition-all">Contact Us</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-white">
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }} 
              animate={{ opacity: 1, scale: 1 }} 
              transition={{ duration: 0.5, type: 'spring' }}
              className="inline-block px-4 py-1.5 rounded-full bg-teal-50 text-teal-700 text-xs font-bold tracking-wider uppercase mb-6 border border-teal-100"
            >
              Medical Device Development
            </motion.div>
            <motion.h1 
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.1 }
                }
              }}
              className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight mb-6"
            >
              <motion.span variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="block">Everything begins</motion.span>
              <motion.span variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="text-transparent bg-clip-text bg-gradient-to-r from-[#00c9a7] to-[#0078d4] block">with an idea.</motion.span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl leading-relaxed"
            >
              At Medovate, we are dedicated to simplifying the process of bringing your novel medical technologies to life, developing innovative solutions to resolve unmet clinical needs.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 0.6, type: 'spring' }}
              className="flex flex-wrap gap-4"
            >
              <a href="#pipeline" className="px-8 py-3.5 bg-[#00c9a7] text-white font-semibold rounded-full hover:bg-teal-600 hover:shadow-xl hover:-translate-y-1 transition-all flex items-center gap-2">
                Explore Our Pipeline <ArrowRight size={18} />
              </a>
            </motion.div>
          </div>
        </div>
        {/* Decorative Animated Background Elements */}
        <ParticleBackground />
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
              x: [0, 50, 0],
              y: [0, 50, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute top-0 right-0 -mr-40 -mt-20 w-[600px] h-[600px] bg-[#00c9a7] opacity-[0.05] rounded-full blur-[80px]"
          />
          <motion.div
            animate={{
              scale: [1, 1.5, 1],
              rotate: [0, -90, 0],
              x: [0, -100, 0],
              y: [0, 100, 0],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute bottom-0 left-0 -ml-40 -mb-20 w-[500px] h-[500px] bg-blue-500 opacity-[0.05] rounded-full blur-[80px]"
          />
        </div>
      </section>

      {/* Pipeline Stats */}
      <section className="bg-white border-y border-slate-100 py-12">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-slate-100">
            {[{title: "Global Reach", val: "60+", desc: "Countries"}, {title: "Founded", val: "2017", desc: "Out of NHS"}, {title: "Quality", val: "ISO", desc: "13485:2016"}, {title: "Portfolio", val: "5+", desc: "Products"}].map((stat, i) => (
              <motion.div key={i} {...fadeUpParams} transition={{ delay: i * 0.1 }} className="text-center px-4">
                <div className="text-4xl font-extrabold text-slate-900 mb-1">{stat.val}</div>
                <div className="text-sm font-semibold text-[#00c9a7] uppercase tracking-wider">{stat.title}</div>
                <div className="text-xs text-slate-500 mt-1">{stat.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pipeline Section */}
      <section id="pipeline" className="py-24 bg-slate-50">
        <div className="container mx-auto px-6 max-w-7xl">
          <motion.div {...fadeUpParams} className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-teal-600 uppercase tracking-widest mb-3">Our Approach</h2>
            <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">Medical device development <span className="text-[#00c9a7]">pipeline</span></h3>
            <p className="text-slate-600">Medovate works across the full medical device development pipeline mapping the journey from concept to product.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "IDEA", desc: "We develop any individual clinical creators ideas in conjunction with the NHS to provide innovative solutions to resolve unmet needs." },
              { step: "02", title: "CONCEPT", desc: "We provide a dedicated channel for evaluating which concepts have the highest potential to provide best value for providers and patients." },
              { step: "03", title: "DEVELOPMENT", desc: "We work with clinical inventors to develop relevant, usable solutions developed for clinicians and their patients." },
              { step: "04", title: "VALIDATION", desc: "Our unique partnership with the NHS provides unrivalled access to resources and experts. At this stage we also secure regulatory approval." },
              { step: "05", title: "MARKET", desc: "We launch medical device products into appropriate global markets, mobilising early adopters to drive uptake of new technologies." },
              { step: "06", title: "ADOPTION", desc: "We identify the most effective model for product adoption, ensuring new technologies are delivered swiftly to healthcare organisations." }
            ].map((item, i) => (
              <motion.div 
                key={i} 
                {...fadeUpParams} 
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-teal-100 transition-all group"
              >
                <div className="w-12 h-12 bg-teal-50 text-[#00c9a7] rounded-xl flex items-center justify-center font-bold text-xl mb-6 group-hover:scale-110 group-hover:bg-[#00c9a7] group-hover:text-white transition-all">
                  {item.step}
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h4>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-6 max-w-7xl">
          <motion.div {...fadeUpParams} className="mb-16">
            <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">Our Portfolio</h2>
            <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900">Innovative Products</h3>
          </motion.div>

          <div className="space-y-32">
            {/* Safira */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="order-2 md:order-1">
                <span className="text-[#00c9a7] font-semibold tracking-wide text-sm uppercase">Regional Anaesthesia</span>
                <h4 className="text-4xl font-extrabold mt-2 mb-4 text-slate-900">Safira®</h4>
                <p className="text-xl font-medium text-slate-700 mb-4">Giving Anaesthetists Control</p>
                <p className="text-slate-600 mb-8 leading-relaxed">System to transform Regional Anaesthesia into a single operator procedure alongside a built-in safety mechanism, to automatically limit injection pressure, reducing the risk of nerve injury.</p>
                <button className="text-[#0078d4] font-semibold hover:text-[#00c9a7] flex items-center gap-2 transition-colors">
                  Learn more <ArrowRight size={16} />
                </button>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="order-1 md:order-2">
                <div className="relative h-[300px] w-full rounded-3xl bg-slate-100 flex items-center justify-center shadow-inner overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-tr from-teal-100/40 to-blue-50/40"></div>
                  {/* Real Image path placeholder */}
                  <img src="/wp-content/uploads/2022/04/safira-list-image-copy.png" alt="Safira" className="z-10 object-contain max-h-[80%] drop-shadow-2xl" onError={(e) => { e.currentTarget.style.display='none'; }}/>
                </div>
              </motion.div>
            </div>

            {/* Glucosave */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <div className="relative h-[300px] w-full rounded-3xl bg-slate-100 flex items-center justify-center shadow-inner overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-tr from-green-100/40 to-emerald-50/40"></div>
                  {/* Real Image path placeholder */}
                  <img src="/wp-content/uploads/2022/04/glucosave-list-image.webp" alt="Glucosave" className="z-10 object-contain max-h-[80%] drop-shadow-2xl" onError={(e) => { e.currentTarget.style.display='none'; }}/>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <span className="text-[#00c9a7] font-semibold tracking-wide text-sm uppercase">Safer Blood Sampling</span>
                <h4 className="text-4xl font-extrabold mt-2 mb-4 text-slate-900">Glucosave®</h4>
                <p className="text-slate-600 mb-8 leading-relaxed">Patient safety solution to help prevent inappropriate administration of insulin to patients in critical care settings.</p>
                <button className="text-[#0078d4] font-semibold hover:text-[#00c9a7] flex items-center gap-2 transition-colors">
                  Learn more <ArrowRight size={16} />
                </button>
              </motion.div>
            </div>
            
            {/* Humidicare */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="order-2 md:order-1">
                <span className="text-[#00c9a7] font-semibold tracking-wide text-sm uppercase">Respiratory Care</span>
                <h4 className="text-4xl font-extrabold mt-2 mb-4 text-slate-900">Humidicare®</h4>
                <p className="text-xl font-medium text-slate-700 mb-4">Preventing humidification errors</p>
                <p className="text-slate-600 mb-8 leading-relaxed">Novel heat and moisture exchanger (HME) visually alerts clinicians to presence of both active and passive devices in mechanical breathing circuits.</p>
                <button className="text-[#0078d4] font-semibold hover:text-[#00c9a7] flex items-center gap-2 transition-colors">
                  Learn more <ArrowRight size={16} />
                </button>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="order-1 md:order-2">
                <div className="relative h-[300px] w-full rounded-3xl bg-slate-100 flex items-center justify-center shadow-inner overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-100/40 to-indigo-50/40"></div>
                  <img src="/wp-content/uploads/2022/04/Humidicare_Trans-600x580.png" alt="Humidicare" className="z-10 object-contain max-h-[80%] drop-shadow-2xl" onError={(e) => { e.currentTarget.style.display='none'; }}/>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* About/Values Section */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.medovate.co.uk/wp-content/themes/medovate/img/world-map.svg')] bg-center bg-no-repeat bg-cover"></div>
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="grid md:grid-cols-2 gap-16">
            <motion.div {...fadeUpParams}>
              <h2 className="text-3xl md:text-5xl font-extrabold mb-6">Born out of <span className="text-[#00c9a7]">the NHS</span></h2>
              <p className="text-slate-300 text-lg mb-6 leading-relaxed">Medovate is a medical device manufacturer like no other. Our business is purposefully built to provide a dedicated route to market for clinician inspired medical device innovations.</p>
              <ul className="space-y-4 mb-8">
                {["Partnership with the NHS", "Quality ISO 13485:2016", "Global Adoption Focus", "Clinician Inspired Design"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-300">
                    <ShieldCheck className="text-[#00c9a7]" size={20} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div {...fadeUpParams} transition={{ delay: 0.2 }} className="bg-slate-800/50 backdrop-blur-xl p-8 rounded-3xl border border-slate-700">
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-3"><Globe className="text-[#00c9a7]"/> Our Mission</h3>
              <p className="text-slate-300 italic mb-8 border-l-4 border-[#00c9a7] pl-4">"We aim to improve patient care and safety by supplying innovative Medtech solutions inspired by clinicians and developed in partnership with the NHS."</p>
              
              <h3 className="text-2xl font-bold mb-4 mt-12 flex items-center gap-3"><Award className="text-[#00c9a7]"/> Awards</h3>
              <p className="text-slate-300 leading-relaxed">SAFIRA® awarded HSJ 'Patient Safety Innovation of the Year 2021'<br/><br/>Medovate named 'Medtech Company of the Year 2022'</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-200 pt-20 pb-10 text-slate-600 font-medium">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="flex flex-col mb-6">
                <span className="text-2xl font-black text-slate-900 tracking-tight">MEDO<span className="text-[#00c9a7]">VATE</span></span>
                <span className="text-[10px] uppercase font-semibold text-slate-500 tracking-widest leading-none mt-1">Developing Innovation</span>
              </div>
              <p className="text-sm mb-6 leading-relaxed">Experienced in commercialising new medical devices with clinical creators working in the NHS and beyond.</p>
              <div className="flex flex-col gap-3 text-sm">
                <span className="flex items-center gap-2"><Mail size={16} className="text-[#00c9a7]"/> info@medovate.co.uk</span>
                <span className="flex items-center gap-2"><Phone size={16} className="text-[#00c9a7]"/> +44 (0) 1234 56789</span>
                <span className="flex items-center gap-2"><MapPin size={16} className="text-[#00c9a7]"/> Cambridge, UK</span>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-slate-900 mb-6 uppercase text-sm tracking-wider">Company</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="hover:text-[#00c9a7] transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-[#00c9a7] transition-colors">Innovation Pipeline</a></li>
                <li><a href="#" className="hover:text-[#00c9a7] transition-colors">Meet Stuart Thomson</a></li>
                <li><a href="#" className="hover:text-[#00c9a7] transition-colors">News & Events</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-6 uppercase text-sm tracking-wider">Products</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="hover:text-[#00c9a7] transition-colors">Safira®</a></li>
                <li><a href="#" className="hover:text-[#00c9a7] transition-colors">Glucosave®</a></li>
                <li><a href="#" className="hover:text-[#00c9a7] transition-colors">Humidicare®</a></li>
                <li><a href="#" className="hover:text-[#00c9a7] transition-colors">LUMEVAC™</a></li>
                <li><a href="#" className="hover:text-[#00c9a7] transition-colors">CamPROBE</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-6 uppercase text-sm tracking-wider">Newsletter</h4>
              <p className="text-sm mb-4">Subscribe to receive innovation updates and details of educational webinars.</p>
              <div className="flex border border-slate-200 rounded-full overflow-hidden bg-white shadow-sm hover:border-[#00c9a7] transition-colors focus-within:ring-2 ring-teal-100">
                <input type="email" placeholder="Your Email" className="px-4 py-2 w-full outline-none text-sm bg-transparent" />
                <button className="bg-[#00c9a7] text-white px-4 font-semibold text-sm hover:bg-teal-600 transition-colors">→</button>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500">
            <p>&copy; 2026 Medovate. All Rights Reserved.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a href="#" className="hover:text-[#00c9a7]">Cookies & Privacy</a>
              <a href="#" className="hover:text-[#00c9a7]">Terms of Use</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
