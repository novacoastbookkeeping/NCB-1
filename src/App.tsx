/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  Calculator, 
  FileText, 
  Cloud, 
  Users, 
  ShieldCheck, 
  TrendingUp, 
  Anchor, 
  Ship, 
  Navigation, 
  ChevronRight, 
  Check, 
  MapPin, 
  Phone, 
  Mail,
  Menu,
  X,
  Briefcase,
  LineChart,
  Wallet,
  Lightbulb,
  Landmark,
  History,
  Eye,
  PhoneCall,
  Shield
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';

// Define the steps for the quote engine
type Step = 1 | 2 | 3 | 4;

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Quote Engine State
  const [quoteStep, setQuoteStep] = useState<Step>(1);
  const [quoteData, setQuoteData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    services: [] as string[],
    revenue: '',
    employees: '',
    additionalInfo: ''
  });

  // Handle scroll for sticky nav styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleService = (service: string) => {
    setQuoteData(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }));
  };

  const nextStep = () => {
    setQuoteStep(prev => (prev < 4 ? prev + 1 : prev) as Step);
    // Scroll to top of the form smoothly
    document.getElementById('quote-engine')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const prevStep = () => {
    setQuoteStep(prev => (prev > 1 ? prev - 1 : prev) as Step);
  };

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const submitQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "09eaea35-3a3e-4fb2-a077-85f8ee9d3cb2", 
          subject: `New Lead: ${quoteData.company} - ${quoteData.firstName} ${quoteData.lastName}`,
          name: `${quoteData.firstName} ${quoteData.lastName}`,
          email: quoteData.email,
          company: quoteData.company,
          required_services: quoteData.services.join(", "),
          annual_revenue: quoteData.revenue,
          team_size: quoteData.employees,
          additional_notes: quoteData.additionalInfo,
        }),
      });

      const result = await response.json();
      if (result.success) {
        nextStep(); // Move to the success screen
      } else {
        console.error("Web3Forms Error:", result);
        setSubmitError(result.message || "There was an issue submitting your quote. Please try again.");
      }
    } catch (error: any) {
       console.error("Fetch Error:", error);
       setSubmitError(error.message || "Network error. Please try again later.");
    } finally {
       setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-4 border-b border-slate-200' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Anchor className={`w-8 h-8 ${isScrolled ? 'text-teal' : 'text-slate-900'}`} />
            <span className="font-sans text-2xl tracking-tight text-slate-900 font-bold">Nova Coast Bookkeeping</span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-slate-600 hover:text-teal font-medium transition-colors uppercase tracking-widest text-xs">Expertise</a>
            <a href="#advantage" className="text-slate-600 hover:text-teal font-medium transition-colors uppercase tracking-widest text-xs">Why Nova Coast?</a>
            <a href="#quote-engine" className="bg-teal hover:opacity-90 text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all">
              Request Quote
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-slate-900"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-slate-200 overflow-hidden shadow-sm"
            >
              <div className="px-4 py-6 flex flex-col gap-4">
                <a onClick={() => setIsMobileMenuOpen(false)} href="#services" className="text-slate-600 hover:text-teal uppercase tracking-widest text-xs font-bold">Expertise</a>
                <a onClick={() => setIsMobileMenuOpen(false)} href="#advantage" className="text-slate-600 hover:text-teal uppercase tracking-widest text-xs font-bold">Why Nova Coast?</a>
                <a onClick={() => setIsMobileMenuOpen(false)} href="#quote-engine" className="text-teal font-bold uppercase tracking-widest text-xs mt-4">Request a Quote</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-slate-50">
        {/* Subtle Decorative Elements */}
        <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#0f172a 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
          <motion.div 
            animate={{ 
              rotate: [0, 5, 0],
              scale: [1, 1.05, 1]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-1/4 -left-1/4 w-[150%] h-[150%] opacity-[0.02]"
          >
             <Anchor className="w-full h-full text-slate-900" strokeWidth={0.1} />
          </motion.div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col lg:flex-row items-center gap-12">
          <div className="w-full lg:w-1/2">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-teal backdrop-blur-sm mb-6 shadow-sm"
            >
              <MapPin className="w-4 h-4" />
              <span className="text-sm font-medium tracking-wide">Halifax, Nova Scotia</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl font-sans font-bold text-slate-900 leading-tight mb-6 tracking-tight"
            >
              Clarity for <br/>
              <span className="text-teal">
                Atlantic Business.
              </span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-slate-600 leading-relaxed mb-10 max-w-xl"
            >
              Moving beyond standard spreadsheets to become your proactive financial partner. We manage the complexity of your books, so you can steer the ship.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a href="#quote-engine" className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs transition-all shadow-md group">
                Begin Your Consultation
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#services" className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs transition-all shadow-sm">
                Explore Services
              </a>
            </motion.div>
          </div>
          
          <div className="w-full lg:w-1/2 mt-12 lg:mt-0 relative flex justify-center items-center">
            {/* Background Glow Aura */}
            <div className="absolute inset-0 bg-teal/5 blur-[120px] rounded-full z-0"></div>

            {/* Main Visual Container: Bento Style Dashboard */}
            <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.8, delay: 0.4 }}
               className="relative w-full max-w-lg aspect-square rounded-[2.5rem] border border-slate-200 bg-white/40 backdrop-blur-3xl p-4 sm:p-6 shadow-[0_20px_50px_rgba(15,23,42,0.05)] z-10 overflow-hidden"
            >
               {/* Decorative background nautical element (Compass rose) */}
               <div className="absolute -bottom-10 -right-10 opacity-[0.02] pointer-events-none">
                 <Anchor className="w-64 h-64 text-slate-900" />
               </div>

               <div className="relative z-10 w-full h-full grid grid-cols-2 grid-rows-2 gap-3 sm:gap-4">
                 
                 {/* Top Left: Revenue Chart */}
                 <motion.div
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ delay: 0.6 }}
                   className="col-span-1 row-span-1 bg-white border border-slate-100 p-4 rounded-2xl shadow-sm flex flex-col justify-between"
                 >
                   <div>
                     <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-1">Monthly Cashflow</p>
                     <p className="text-xl font-bold text-slate-900">$24.5k<span className="text-[10px] text-teal ml-1">+12%</span></p>
                   </div>
                   <div className="h-12 w-full flex items-end gap-1">
                     {[40, 60, 45, 90, 65, 80].map((h, i) => (
                       <motion.div 
                         key={i}
                         initial={{ height: 0 }}
                         animate={{ height: `${h}%` }}
                         transition={{ delay: 0.8 + (i * 0.1), duration: 1 }}
                         className={`flex-1 rounded-t-sm ${i === 5 ? 'bg-teal' : 'bg-teal/20'}`}
                       />
                     ))}
                   </div>
                 </motion.div>

                 {/* Top Right: Status Badge */}
                 <motion.div
                   initial={{ opacity: 0, scale: 0.9 }}
                   animate={{ opacity: 1, scale: 1 }}
                   transition={{ delay: 0.7 }}
                   className="col-span-1 row-span-1 bg-teal text-white p-4 rounded-2xl shadow-lg flex flex-col justify-between"
                 >
                   <div className="h-8 w-8 rounded-lg bg-white/20 flex items-center justify-center">
                     <ShieldCheck className="w-5 h-5 text-white" />
                   </div>
                   <div>
                     <p className="text-[10.5px] font-bold uppercase tracking-widest text-teal-100 mb-0.5">Audit Status</p>
                     <p className="text-lg font-bold">100% Secure</p>
                   </div>
                 </motion.div>

                 {/* Bottom Wide: Transactions */}
                 <motion.div
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ delay: 0.8 }}
                   className="col-span-2 row-span-1 bg-white border border-slate-100 p-4 rounded-2xl shadow-sm space-y-3"
                 >
                   <div className="flex items-center justify-between">
                     <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Recent Activity</p>
                     <History className="w-3 h-3 text-slate-300" />
                   </div>
                   <div className="space-y-2">
                     <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-100/50">
                        <div className="flex items-center gap-2 max-w-[70%]">
                          <div className="w-1.5 h-1.5 rounded-full bg-teal"></div>
                          <span className="text-[11px] font-medium text-slate-600 truncate">Payroll Processed (Q1)</span>
                        </div>
                        <span className="text-[10px] font-bold text-slate-400">Mar 22</span>
                     </div>
                     <div className="flex items-center justify-between p-2 rounded-lg bg-teal/5 border border-teal/10">
                        <div className="flex items-center gap-2 max-w-[70%]">
                          <div className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse"></div>
                          <span className="text-[11px] font-medium text-teal-700 truncate">HST Filing Active</span>
                        </div>
                        <span className="text-[10px] font-bold text-teal-600">Active</span>
                     </div>
                   </div>
                 </motion.div>
                 
               </div>
            </motion.div>

            {/* Floating Decorative Elements */}
            <motion.div 
               animate={{ y: [0, -15, 0] }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className="absolute -top-6 -right-6 h-20 w-20 rounded-full bg-blue-50 border border-blue-100/50 shadow-xl flex items-center justify-center z-20"
            >
               <TrendingUp className="w-8 h-8 text-blue-500 opacity-20" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Banner */}
      <div className="bg-slate-900 py-8">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-center text-slate-300 italic text-lg lg:text-xl font-medium">
              "Providing extraordinary, bespoke financial oversight for established enterprises across the Maritimes."
            </p>
         </div>
      </div>

      {/* Services Section */}
      <section id="services" className="py-24 bg-slate-50 relative border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-teal font-bold tracking-widest uppercase text-xs mb-3">Our Expertise</h2>
            <h3 className="text-4xl md:text-5xl font-sans font-bold text-slate-900 mb-6 tracking-tight">Comprehensive Financial Architecture</h3>
            <p className="text-slate-600 text-lg leading-relaxed">
              We replace chaos with clarity. Our services represent a full-suite approach to financial health, designed explicitly for modern Halifax businesses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: FileText, title: "Full-Cycle Bookkeeping", desc: "Meticulous daily, weekly, and monthly tracking of every transaction. We ensure your ledgers are pristine, balanced, and perfectly organized." },
              { icon: ShieldCheck, title: "HST/GST Compliance", desc: "Navigate CRA requirements with unwavering confidence. We handle precise tracking, remittance, and filing, keeping you entirely compliant." },
              { icon: Users, title: "Payroll Management", desc: "Seamless, on-time payroll delivery for small to mid-sized teams. We manage deductions, T4s, and ROEs with precision and confidentiality." },
              { icon: Calculator, title: "Year-End Preparation", desc: "Transform year-end from a crisis into a smooth handoff. We prepare immaculate, audit-ready packages for your corporate tax accountant." },
              { icon: Landmark, title: "Corporate & Personal Tax", desc: "Comprehensive tax preparation and filing for your enterprise (T2) and your personal or family needs (T1). We align strategies to maximize savings and ensure strict CRA compliance." },
              { icon: History, title: "Historical Catch-up & Cleanup", desc: "Months (or years) behind? We specialize in untangling messy histories, rescuing neglected books, and bringing your financial baseline up to our meticulous standard." }
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="card-glass p-8 rounded-2xl transition-all group"
              >
                <div className="w-14 h-14 bg-teal/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-teal transition-colors">
                  <service.icon className="w-7 h-7 text-teal group-hover:text-white transition-colors" />
                </div>
                <h4 className="text-xl font-sans font-bold text-slate-900 mb-3">{service.title}</h4>
                <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                  {service.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Nova Coast Advantage */}
      <section id="advantage" className="py-24 bg-white relative overflow-hidden border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            
            <div className="lg:w-1/2">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-teal font-bold tracking-widest uppercase text-xs mb-3">Our Philosophy</h2>
                <h3 className="text-4xl md:text-5xl font-sans font-bold text-slate-900 mb-6 tracking-tight">The Antidote to Traditional Accounting</h3>
                <p className="text-slate-600 text-lg leading-relaxed mb-8">
                  Most business owners only hear from their bookkeeper when taxes are due or something is wrong. We believe your financial data should be a compass, not just a historical record. We operate as a seamless extension of your leadership team.
                </p>

                <div className="space-y-8">
                  <div className="flex gap-4">
                    <div className="mt-1 bg-slate-50 border border-slate-100 shadow-sm p-2 rounded-lg h-fit">
                      <Eye className="w-6 h-6 text-teal" />
                    </div>
                    <div>
                      <h4 className="text-xl font-sans font-bold text-slate-900 mb-2">Forward-Looking Strategy</h4>
                      <p className="text-slate-600 text-sm">We don't just input data into a spreadsheet. We look through the windshield, not the rearview mirror, delivering insights that help you make profitable decisions today.</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="mt-1 bg-slate-50 border border-slate-100 shadow-sm p-2 rounded-lg h-fit">
                      <PhoneCall className="w-6 h-6 text-teal" />
                    </div>
                    <div>
                      <h4 className="text-xl font-sans font-bold text-slate-900 mb-2">Direct Line to Your Expert</h4>
                      <p className="text-slate-600 text-sm">No junior staff handoffs, no offshore white-labeling, and no waiting days for an email reply. You have a direct, localized partnership with a dedicated Halifax expert.</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="mt-1 bg-slate-50 border border-slate-100 shadow-sm p-2 rounded-lg h-fit">
                      <Shield className="w-6 h-6 text-teal" />
                    </div>
                    <div>
                      <h4 className="text-xl font-sans font-bold text-slate-900 mb-2">The Audit-Proof Standard</h4>
                      <p className="text-slate-600 text-sm">We implement comprehensive internal controls and dual-review systems. The result? Books that are impeccably balanced, perpetually compliant, and permanently audit-ready.</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="lg:w-1/2 relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5] md:aspect-square bg-slate-100 group"
              >
                <img 
                  src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=2626&auto=format&fit=crop" 
                  alt="Modern financial expertise" 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/5 transition-colors duration-500"></div>
                
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent pt-32">
                  <div className="flex items-center gap-4 text-white">
                    <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center backdrop-blur-md">
                      <Anchor className="w-6 h-6 text-teal-400" />
                    </div>
                    <div>
                      <p className="font-sans font-bold text-lg">Nova Coast Bookkeeping</p>
                      <p className="text-slate-300 text-sm font-medium">Founded in Halifax, NS</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* Quote Engine / Contact Form */}
      <section id="quote-engine" className="py-24 bg-slate-50 relative border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-teal font-bold tracking-widest uppercase text-xs mb-3">Get Started</h2>
            <h3 className="text-4xl md:text-5xl font-sans font-bold text-slate-900 mb-6 tracking-tight">Request a Personalized Quote</h3>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Every business is unique. Skip the rigid tiers and help us understand your specific operations to craft a bespoke engagement proposal.
            </p>
          </div>

          <div className="card-glass rounded-3xl p-8 md:p-12 relative overflow-hidden">
            
            {/* Progress indicator */}
            <div className="flex justify-between items-center mb-10 relative">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-slate-100 -z-10 rounded-full"></div>
              <div 
                className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-teal -z-10 rounded-full transition-all duration-500"
                style={{ width: `${((quoteStep - 1) / 3) * 100}%` }}
              ></div>
              
              {[1, 2, 3, 4].map(step => (
                <div 
                  key={step}
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ${
                    quoteStep > step 
                      ? 'bg-teal text-white' 
                      : quoteStep === step 
                        ? 'bg-slate-900 text-white ring-4 ring-teal/20' 
                        : 'bg-white border border-slate-200 text-slate-400'
                  }`}
                >
                  {quoteStep > step ? <Check className="w-5 h-5" /> : step}
                </div>
              ))}
            </div>

            <form onSubmit={submitQuote} className="min-h-[300px]">
              <AnimatePresence mode="wait">
                
                {quoteStep === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div>
                      <h4 className="text-2xl font-sans font-bold text-slate-900 mb-2">Introduction</h4>
                      <p className="text-slate-600 mb-6">Let's start with the basics. Who are we speaking with?</p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">First Name</label>
                        <input 
                          type="text" 
                          required
                          value={quoteData.firstName}
                          onChange={e => setQuoteData({...quoteData, firstName: e.target.value})}
                          className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none transition-all placeholder-slate-400"
                          placeholder="Jane"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Last Name</label>
                        <input 
                          type="text" 
                          required
                          value={quoteData.lastName}
                          onChange={e => setQuoteData({...quoteData, lastName: e.target.value})}
                          className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none transition-all placeholder-slate-400"
                          placeholder="Doe"
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Work Email</label>
                        <input 
                          type="email" 
                          required
                          value={quoteData.email}
                          onChange={e => setQuoteData({...quoteData, email: e.target.value})}
                          className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none transition-all placeholder-slate-400"
                          placeholder="jane@company.ca"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Company Name</label>
                        <input 
                          type="text" 
                          required
                          value={quoteData.company}
                          onChange={e => setQuoteData({...quoteData, company: e.target.value})}
                          className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none transition-all placeholder-slate-400"
                          placeholder="Acme Atlantic Ltd."
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {quoteStep === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div>
                      <h4 className="text-2xl font-sans font-bold text-slate-900 mb-2">Required Capabilities</h4>
                      <p className="text-slate-600 mb-6">Select the areas where you need specialized support.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        "Full-Cycle Bookkeeping",
                        "Historical Catch-up & Cleanup",
                        "HST/GST Compliance",
                        "Payroll Management",
                        "Year-End Preparation",
                        "Corporate & Personal Tax"
                      ].map((service) => {
                        const isSelected = quoteData.services.includes(service);
                        return (
                          <div 
                            key={service}
                            onClick={() => handleToggleService(service)}
                            className={`cursor-pointer p-4 rounded-xl border transition-all flex items-center gap-3
                              ${isSelected ? 'border-teal bg-teal/10 text-teal' : 'border-slate-200 hover:border-slate-300 bg-slate-50 text-slate-600'}`}
                          >
                            <div className={`w-6 h-6 rounded border flex items-center justify-center transition-colors
                              ${isSelected ? 'bg-teal border-teal' : 'border-slate-300 bg-white'}`}>
                              {isSelected && <Check className="w-4 h-4 text-white" />}
                            </div>
                            <span className="font-medium text-slate-900">
                              {service}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {quoteStep === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-8"
                  >
                    <div>
                      <h4 className="text-2xl font-sans font-bold text-slate-900 mb-2">Operational Scale</h4>
                      <p className="text-slate-600 mb-6">Help us gauge the complexity of your engagements.</p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-4">Estimated Annual Revenue</label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {["Under $500k", "$500k - $2M", "Over $2M"].map(rev => (
                          <div 
                            key={rev}
                            onClick={() => setQuoteData({...quoteData, revenue: rev})}
                            className={`cursor-pointer px-4 py-3 rounded-xl border text-center transition-all
                              ${quoteData.revenue === rev ? 'border-teal bg-teal/10 text-teal font-bold' : 'border-slate-200 text-slate-600 hover:border-slate-300 bg-slate-50'}`}
                          >
                            {rev}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-4">Team Size (for Payroll)</label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {["Just Me", "1-5", "6-20", "20+"].map(emp => (
                          <div 
                            key={emp}
                            onClick={() => setQuoteData({...quoteData, employees: emp})}
                            className={`cursor-pointer px-4 py-3 rounded-xl border text-center transition-all
                              ${quoteData.employees === emp ? 'border-teal bg-teal/10 text-teal font-bold' : 'border-slate-200 text-slate-600 hover:border-slate-300 bg-slate-50'}`}
                          >
                            {emp}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Anything else we should know?</label>
                      <textarea 
                        value={quoteData.additionalInfo}
                        onChange={e => setQuoteData({...quoteData, additionalInfo: e.target.value})}
                        className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none transition-all min-h-[100px] resize-y placeholder-slate-400"
                        placeholder="Current software, specific pain points, urgency..."
                      />
                    </div>
                  </motion.div>
                )}

                {quoteStep === 4 && (
                  <motion.div
                    key="step4"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 bg-teal/10 text-teal rounded-full flex items-center justify-center mx-auto mb-6">
                      <Check className="w-10 h-10" />
                    </div>
                    <h4 className="text-3xl font-sans font-bold text-slate-900 mb-4">Inquiry Received</h4>
                    <p className="text-slate-600 text-lg max-w-lg mx-auto mb-8">
                      Thank you, {quoteData.firstName || 'there'}. We have received your details and will process an initial assessment shortly. Expect to hear from our Halifax office within 24 hours to schedule a brief discovery call.
                    </p>
                    <button 
                      onClick={() => {
                        setQuoteStep(1);
                        setQuoteData({
                          firstName: '', lastName: '', email: '', company: '', services: [], revenue: '', employees: '', additionalInfo: ''
                        });
                      }}
                      className="text-teal font-medium hover:text-teal-700 transition-colors underline underline-offset-4"
                    >
                      Submit another inquiry
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Form Controls */}
              {quoteStep < 4 && (
                <div className="mt-10 pt-6 border-t border-slate-200 flex justify-between items-center">
                  {quoteStep > 1 ? (
                    <button 
                      type="button" 
                      onClick={prevStep}
                      className="text-slate-500 hover:text-slate-900 font-medium px-4 py-2 transition-colors uppercase tracking-widest text-xs"
                    >
                      ← Back
                    </button>
                  ) : <div></div>}
                  
                  {quoteStep < 3 ? (
                    <button 
                      type="button"
                      onClick={nextStep}
                      disabled={quoteStep === 1 && (!quoteData.firstName || !quoteData.lastName || !quoteData.email || !quoteData.company)}
                      className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-3 rounded-full font-bold uppercase tracking-widest text-xs transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Continue
                    </button>
                  ) : (
                    <div className="flex flex-col items-end gap-2">
                      <button 
                        type="submit"
                        disabled={isSubmitting}
                        className="bg-teal hover:opacity-90 text-white px-8 py-3 rounded-full font-bold uppercase tracking-widest text-xs transition-all shadow-md disabled:opacity-50 flex items-center gap-2"
                      >
                        {isSubmitting ? 'Sending...' : 'Submit for Review'}
                      </button>
                      {submitError && <p className="text-red-500 text-xs font-medium">{submitError}</p>}
                    </div>
                  )}
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <Anchor className="w-6 h-6 text-teal" />
                <span className="font-sans text-2xl tracking-tight text-white font-bold">Nova Coast</span>
              </div>
              <p className="text-slate-400 max-w-sm leading-relaxed mb-8 font-sans">
                Elevating the standard of financial administration for professional teams and modern enterprises across Nova Scotia and beyond.
              </p>
            </div>

            <div>
              <h5 className="text-white font-bold mb-6 font-sans uppercase tracking-wider text-sm">Contact</h5>
              <ul className="space-y-4 font-sans">
                <li className="flex items-start gap-3 text-slate-400">
                  <MapPin className="w-5 h-5 text-teal shrink-0 mt-0.5" />
                  <span>Halifax, Nova Scotia<br/>Canada</span>
                </li>
                <li className="flex items-center gap-3 text-slate-400">
                  <Mail className="w-5 h-5 text-teal shrink-0" />
                  <a href="mailto:hello@novacoastbookkeeping.ca" className="hover:text-white transition-colors">novacoastbookkeeping@gmail.com</a>
                </li>
                <li className="flex items-center gap-3 text-slate-400">
                  <Phone className="w-5 h-5 text-teal shrink-0" />
                  <span>+1 782-899-0409</span>
                </li>
                <li className="flex items-center gap-3 text-slate-400">
                  <Phone className="w-5 h-5 text-teal shrink-0" />
                  <span>+1 548-333-4822</span>
                </li>
              </ul>
            </div>

            <div>
              <h5 className="text-white font-bold mb-6 font-sans uppercase tracking-wider text-sm">Services</h5>
              <ul className="space-y-3 font-sans">
                {["Cloud Accounting", "Full-Cycle Ledgers", "Payroll Solutions", "Tax Preparation", "Financial Strategy"].map(item => (
                  <li key={item}>
                    <a href="#services" className="text-slate-400 hover:text-white transition-colors text-sm">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
            
          </div>
          
          <div className="pt-8 border-t border-slate-800 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">
              © {new Date().getFullYear()} Nova Coast Bookkeeping. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      <Analytics />
      <SpeedInsights />
    </div>
  );
}
