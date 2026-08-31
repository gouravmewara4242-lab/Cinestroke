import React, { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Mail, MessageSquare, Instagram, Linkedin, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');
    try {
      const { error } = await supabase.from('user_feedback').insert([{
        name,
        email,
        message,
        is_approved: false
      }]);
      if (error) {
        throw error;
      }
      setIsSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');
      setTimeout(() => setIsSubmitted(false), 5000);
    } catch (err: any) {
      console.error('Failed to send message:', err);
      setErrorMsg(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-32 px-6" id="contact">
      <div className="container mx-auto">
        <div className="bg-on-surface rounded-[4rem] overflow-hidden shadow-2xl relative">
          <div className="absolute inset-0 signature-gradient opacity-10 mix-blend-overlay"></div>
          <div className="grid grid-cols-1 lg:grid-cols-2 relative z-10">
            <div className="p-8 sm:p-12 md:p-16 lg:p-24 bg-white/5 backdrop-blur-sm">
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-10 leading-tight">Start a <br /> Conversation.</h2>
              <form className="space-y-12" onSubmit={handleSubmit}>
                <div className="relative group">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder=" "
                    className="w-full bg-transparent border-0 border-b-2 border-white/20 px-0 py-4 text-white text-xl focus:ring-0 focus:border-primary transition-all peer"
                  />
                  <label className="absolute left-0 top-4 text-white/50 text-xl font-medium transition-all peer-focus:-translate-y-10 peer-focus:scale-85 peer-focus:text-primary peer-[:not(:placeholder-shown)]:-translate-y-10 peer-[:not(:placeholder-shown)]:scale-85">
                    Your Name
                  </label>
                </div>

                <div className="relative group">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder=" "
                    className="w-full bg-transparent border-0 border-b-2 border-white/20 px-0 py-4 text-white text-xl focus:ring-0 focus:border-primary transition-all peer"
                  />
                  <label className="absolute left-0 top-4 text-white/50 text-xl font-medium transition-all peer-focus:-translate-y-10 peer-focus:scale-85 peer-focus:text-primary peer-[:not(:placeholder-shown)]:-translate-y-10 peer-[:not(:placeholder-shown)]:scale-85">
                    Email Address
                  </label>
                </div>

                <div className="relative group">
                  <textarea
                    required
                    placeholder=" "
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-transparent border-0 border-b-2 border-white/20 px-0 py-4 text-white text-xl focus:ring-0 focus:border-primary transition-all peer"
                  />
                  <label className="absolute left-0 top-4 text-white/50 text-xl font-medium transition-all peer-focus:-translate-y-10 peer-focus:scale-85 peer-focus:text-primary peer-[:not(:placeholder-shown)]:-translate-y-10 peer-[:not(:placeholder-shown)]:scale-85">
                    How can we help?
                  </label>
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="signature-gradient text-white px-16 py-6 rounded-full font-black text-xl hover:scale-105 active:scale-95 transition-all shadow-xl w-full sm:w-auto animate-gradient-shift disabled:opacity-50"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
              
              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 text-primary font-bold text-xl flex items-center gap-2 animate-bounce"
                >
                  <CheckCircle2 /> Message Sent Beautifully!
                </motion.div>
              )}

              {errorMsg && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 text-red-500 font-bold text-xl flex items-center gap-2"
                >
                  <AlertCircle /> {errorMsg}
                </motion.div>
              )}
            </div>
            <div className="p-8 sm:p-12 md:p-16 lg:p-24 flex flex-col justify-between text-white/90">
              <div>
                <p className="text-primary font-black uppercase tracking-[0.3em] mb-12 text-sm">Information</p>
                <div className="space-y-10">
                  <div className="flex items-center gap-6 md:gap-8 group cursor-pointer">
                    <div className="w-14 h-14 md:w-16 md:h-16 flex-shrink-0 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                      <Mail size={24} className="md:w-8 md:h-8" />
                    </div>
                    <span className="text-lg md:text-2xl font-medium break-all">gourav.mewara4242@gmail.com</span>
                  </div>
                  <a href="https://wa.me/918905564811" target="_blank" rel="noreferrer" className="flex items-center gap-6 md:gap-8 group cursor-pointer">
                    <div className="w-14 h-14 md:w-16 md:h-16 flex-shrink-0 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-[#25D366] transition-colors">
                      <MessageSquare size={24} className="md:w-8 md:h-8" />
                    </div>
                    <span className="text-lg md:text-2xl font-medium break-all">+91 89055 64811</span>
                  </a>
                </div>
              </div>
              <div className="mt-20">
                <p className="text-white/40 font-bold mb-8 uppercase tracking-widest text-xs">Social Connections</p>
                <div className="flex flex-wrap gap-8">
                  {[
                    { Icon: Instagram, name: "Instagram", url: "https://www.instagram.com/gouravmewara11/" },
                    { Icon: Linkedin, name: "LinkedIn", url: "https://www.linkedin.com/in/gourav-mewara-4a599a372/" }
                  ].map((item, i) => (
                    <a key={i} href={item.url} target={item.url !== "#" ? "_blank" : undefined} rel={item.url !== "#" ? "noreferrer" : undefined} className="text-xl font-black hover:text-primary transition-all flex items-center gap-2">
                      <item.Icon size={24} />
                      {item.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
