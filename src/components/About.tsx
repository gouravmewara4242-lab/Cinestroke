import React from 'react';
import { motion } from 'motion/react';
import { Brush, Play, ArrowRight } from 'lucide-react';

const About = () => {
  return (
    <section className="relative py-32 bg-surface-container-low" id="about">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="sticky top-32">
              <div className="relative group rounded-[3rem] overflow-hidden shadow-2xl">
                <img
                  alt="Artist Portrait"
                  className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDpFBC3sg30nyRrhCqCYyMeQoisG_Jtw0QtmEEIXxRpq43WGKpUIdOHK23M_d_CH1PbK0JaGvHtlknJ8WBo2lZ6mDTty0VyFmZYC489yjmKgQp-nMMLoblUk5llUersPNZ4TXU2mRx9pjzMW6yisbuck4lwYDUawQY2SvK3Q0TazLmF8ZaIntqclga6mEajEW9K0SCsY-8iqIkDco_vbW7EuigGEQ-Vm56nw9HVT3FV1EXvBbCZDAwLELh5aGwQqgqkNuQ_3ncIlfs"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-primary/20 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute bottom-8 left-8 right-8 p-8 bg-white/90 backdrop-blur-md rounded-2xl border border-white/50 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                  <p className="italic text-primary font-bold">"Design is the silent ambassador of your brand."</p>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="space-y-12 py-10">
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-6xl font-black leading-[1.1] mb-8">Crafting Digital <span className="text-primary">Elegance</span> with Soul.</h2>
              <p className="text-xl text-on-surface-variant leading-relaxed mb-8">
                Based in the heart of creativity, Cinestroke Design is a boutique studio focused on high-end motion graphics and visual storytelling. We don't just build designs; we curate experiences that linger in the mind.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { icon: <Brush className="text-primary" />, title: "Organic Design", desc: "Fluid shapes and hand-crafted textures for a human touch." },
                { icon: <Play className="text-secondary" />, title: "Dynamic Motion", desc: "Animations that breathe life into static interfaces." }
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-8 bg-surface-container rounded-3xl hover:shadow-xl transition-all cursor-default"
                >
                  <div className="w-12 h-12 bg-primary-container/50 rounded-xl flex items-center justify-center mb-6">
                    {item.icon}
                  </div>
                  <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                  <p className="text-on-surface-variant text-sm">{item.desc}</p>
                </motion.div>
              ))}
            </div>

            <motion.button
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="bg-on-surface text-background px-10 py-5 rounded-full font-bold flex items-center gap-4 hover:gap-6 transition-all group"
            >
              Meet the Maker
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
