import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MessageSquare, 
  Send, 
  MapPin, 
  Instagram, 
  Facebook, 
  Twitter, 
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

// Main Application Component
const App = () => {
  const [formState, setFormState] = useState('idle'); // idle, sending, success
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormState('sending');
    // Simulate API call for 2 seconds
    setTimeout(() => setFormState('success'), 2000);
  };

  const contactInfo = [
    { icon: <Phone size={24} />, title: "Call or Text", detail: "07532 757 753", sub: "Mon-Fri, 9am - 6pm" },
    { icon: <Mail size={24} />, title: "Email Us", detail: "contact@k-united.co.uk", sub: "We reply within 24h" },
    { icon: <MapPin size={24} />, title: "Location", detail: "London, United Kingdom", sub: "Online Boutique" }
  ];

  return (
    <div className="min-h-screen bg-[#f8faf9] text-[#1a1c1b] font-sans selection:bg-[#2d5a56]/20">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-stone-200/60">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-serif tracking-tighter flex items-center gap-2"
          >
            <div className="w-8 h-8 bg-[#1a1c1b] flex items-center justify-center rounded-sm">
              <span className="text-[#4fa39b] text-sm font-bold">K</span>
            </div>
            <span>K-UNITED <span className="text-[#2d5a56] font-light">HOMEWARE</span></span>
          </motion.div>
          
          <div className="hidden md:flex space-x-10 text-xs uppercase tracking-[0.2em] font-semibold">
            <a href="#" className="hover:text-[#2d5a56] transition-colors">Shop</a>
            <a href="#" className="text-[#2d5a56] border-b border-[#2d5a56]">Contact</a>
            <a href="#" className="hover:text-[#2d5a56] transition-colors">Curations</a>
          </div>

          <motion.button 
            whileHover={{ scale: 1.05 }}
            className="hidden md:block px-6 py-2 border border-[#1a1c1b] text-xs font-bold uppercase tracking-widest hover:bg-[#1a1c1b] hover:text-white transition-all"
          >
            Log In
          </motion.button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="pt-48 pb-24 px-6 relative">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-5 py-2 bg-[#2d5a56]/10 text-[#2d5a56] rounded-full text-[10px] font-black uppercase tracking-[0.3em] mb-8">
              Get In Touch
            </span>
            <h1 className="text-6xl md:text-8xl font-serif mb-10 leading-[0.9] tracking-tight text-[#1a1c1b]">
              Refined <br />
              <span className="italic text-[#2d5a56]">Hospitality.</span>
            </h1>
            <p className="text-xl text-stone-500 max-w-2xl mx-auto leading-relaxed font-light">
              Elevate your home experience with our curated Sufi collections. Reach out for bespoke orders or assistance.
            </p>
          </motion.div>
        </div>
        <div className="absolute top-40 -left-20 w-96 h-96 bg-[#2d5a56]/5 rounded-full blur-[100px] pointer-events-none"></div>
      </header>

      <main className="max-w-7xl mx-auto px-6 pb-40">
        <div className="grid lg:grid-cols-12 gap-20 items-start">
          
          {/* Left Column: Info & Owner Direct */}
          <div className="lg:col-span-5 space-y-16">
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {contactInfo.map((item, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ x: 8 }}
                  className="flex items-center space-x-6 p-6 group cursor-pointer border-b border-stone-100"
                >
                  <div className="p-4 bg-white text-[#2d5a56] rounded-full border border-stone-100 shadow-sm transition-all group-hover:bg-[#2d5a56] group-hover:text-white">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 mb-1">{item.title}</h3>
                    <p className="text-xl font-medium text-[#1a1c1b]">{item.detail}</p>
                    <p className="text-xs text-[#2d5a56] mt-1 font-medium">{item.sub}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Message the Owner Card */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative overflow-hidden rounded-[2rem] bg-[#111312] p-10 text-white group shadow-2xl shadow-[#2d5a56]/10"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center space-x-4">
                    <div className="w-14 h-14 rounded-full bg-[#2d5a56] flex items-center justify-center font-serif text-2xl">
                      K
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg tracking-tight">Concierge Service</h4>
                      <p className="text-stone-500 text-xs tracking-wider uppercase">Direct to Founder</p>
                    </div>
                  </div>
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
                </div>
                
                <p className="text-stone-300 mb-10 leading-relaxed font-light text-lg">
                  "K-United is built on personal connections. If you require a <span className="text-[#4fa39b]">bespoke sizing</span> or specific curation, I am available to assist you personally."
                </p>

                <motion.button 
                  whileHover={{ scale: 1.02, backgroundColor: '#4fa39b' }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-5 bg-[#2d5a56] text-white rounded-xl font-bold flex items-center justify-center space-x-3 transition-colors shadow-lg shadow-[#2d5a56]/20"
                >
                  <MessageSquare size={20} />
                  <span className="uppercase tracking-[0.1em] text-sm">WhatsApp the Founder</span>
                </motion.button>
              </div>
              <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-[#2d5a56]/20 rounded-full blur-[80px]"></div>
            </motion.div>
          </div>

          {/* Right Column: Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 bg-white rounded-[3rem] p-8 md:p-16 shadow-2xl shadow-stone-200/40 border border-stone-100"
          >
            <div className="mb-12">
              <h2 className="text-4xl font-serif text-[#1a1c1b] mb-3">Send Inquiry</h2>
              <div className="w-12 h-1 bg-[#2d5a56]"></div>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="group space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 group-focus-within:text-[#2d5a56] transition-colors">Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Enter full name"
                    className="w-full px-0 py-3 bg-transparent border-b border-stone-200 focus:border-[#2d5a56] transition-all outline-none text-lg font-light placeholder:text-stone-300"
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="group space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 group-focus-within:text-[#2d5a56] transition-colors">Email</label>
                  <input 
                    required
                    type="email" 
                    placeholder="name@domain.com"
                    className="w-full px-0 py-3 bg-transparent border-b border-stone-200 focus:border-[#2d5a56] transition-all outline-none text-lg font-light placeholder:text-stone-300"
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>

              <div className="group space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 group-focus-within:text-[#2d5a56] transition-colors">Message</label>
                <textarea 
                  required
                  rows="4"
                  placeholder="How can we assist your homeware journey?"
                  className="w-full px-0 py-3 bg-transparent border-b border-stone-200 focus:border-[#2d5a56] transition-all outline-none text-lg font-light resize-none placeholder:text-stone-300"
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>

              <div className="pt-6">
                <motion.button
                  disabled={formState !== 'idle'}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className={`w-full py-6 rounded-2xl font-black text-xs uppercase tracking-[0.3em] flex items-center justify-center space-x-4 transition-all duration-500 shadow-xl
                    ${formState === 'success' 
                      ? 'bg-green-600 text-white shadow-green-200' 
                      : 'bg-[#1a1c1b] text-white hover:bg-[#2d5a56] shadow-stone-200'}
                  `}
                >
                  <AnimatePresence mode="wait">
                    {formState === 'idle' && (
                      <motion.div 
                        key="idle"
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="flex items-center space-x-3"
                      >
                        <span>Send Message</span>
                        <ArrowRight size={16} />
                      </motion.div>
                    )}
                    {formState === 'sending' && (
                      <motion.div 
                        key="sending"
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="flex items-center space-x-3"
                      >
                        <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                        <span>Processing...</span>
                      </motion.div>
                    )}
                    {formState === 'success' && (
                      <motion.div 
                        key="success"
                        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                        className="flex items-center space-x-3"
                      >
                        <CheckCircle2 size={18} />
                        <span>Inquiry Sent</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#111312] py-24 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12 items-center text-center md:text-left">
            <div>
              <div className="font-serif text-3xl mb-4 tracking-tighter">K-UNITED</div>
              <p className="text-stone-500 text-sm font-light max-w-xs">
                Exquisite homeware curated for those who appreciate the finer details of hospitality.
              </p>
            </div>
            <div className="flex justify-center space-x-12">
              <Instagram size={22} className="text-stone-500 hover:text-[#4fa39b] cursor-pointer transition-colors" />
              <Facebook size={22} className="text-stone-500 hover:text-[#4fa39b] cursor-pointer transition-colors" />
              <Twitter size={22} className="text-stone-500 hover:text-[#4fa39b] cursor-pointer transition-colors" />
            </div>
            <div className="text-right flex flex-col items-center md:items-end space-y-2">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-500">London Boutique</span>
              <span className="text-sm font-light text-stone-400">© 2026 K-UNITED HOMEWARE</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
