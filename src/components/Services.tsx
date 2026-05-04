import React from 'react';
import { motion } from 'motion/react';
import { Brush, Play, Settings2, Sparkles } from 'lucide-react';

const Services = () => {
  const services = [
    { icon: <Brush className="text-primary" />, title: "Visual Identity", desc: "Distinctive logos and guidelines that define your aesthetic presence.", tags: ["Logos", "Strategy"] },
    { icon: <Play className="text-secondary" />, title: "Motion Design", desc: "Bespoke animations that bring character and flow to your messaging.", tags: ["2D/3D", "Lottie"] },
    { icon: <Settings2 className="text-tertiary" />, title: "Post-Production", desc: "Cinematic editing and color grading for high-impact video content.", tags: ["Color", "Sound"] },
    { icon: <Sparkles className="text-primary" />, title: "Digital Content", desc: "Tailored assets for social platforms that drive real engagement.", tags: ["Ads", "Feeds"] }
  ];

  return (
    <section className="py-32" id="services">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-24">
          <h2 className="text-6xl font-black mb-8 leading-tight">Mastering the <span className="text-primary italic">Craft.</span></h2>
          <p className="text-xl text-on-surface-variant leading-relaxed">We provide a spectrum of creative services designed to elevate your brand from the noise of the ordinary.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-surface-container-high p-10 rounded-[2.5rem] hover:shadow-2xl transition-all group"
            >
              <div className="w-20 h-20 bg-white rounded-[2rem] flex items-center justify-center mb-10 shadow-sm group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-6">{service.title}</h3>
              <p className="text-on-surface-variant mb-10">{service.desc}</p>
              <div className="flex flex-wrap gap-2">
                {service.tags.map(tag => (
                  <span key={tag} className="px-4 py-1.5 bg-white/50 rounded-full text-xs font-bold">{tag}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
