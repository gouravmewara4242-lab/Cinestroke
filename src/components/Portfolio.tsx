import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { supabase } from '../lib/supabase';

const Portfolio = () => {
  const [filter, setFilter] = useState('all');
  const [dynamicProjects, setDynamicProjects] = useState<any[]>([]);

  useEffect(() => {
    const fetchContent = async () => {
      const { data, error } = await supabase
        .from('viral_content')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data) {
        const formatted = data.map((item: any, idx: number) => ({
          id: `dyn-${item.id}`,
          category: item.category || 'motion',
          title: item.title,
          type: 'Viral Content',
          img: item.media_url,
          span: idx % 3 === 0 ? 'aspect-video lg:col-span-2' : 'aspect-[3/4]',
          external_link: item.external_link
        }));
        setDynamicProjects(formatted);
      }
    };
    fetchContent();
  }, []);
  
  const projects = [
    { id: 1, category: 'motion', title: 'Lumina Flow', type: 'Motion Graphics', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkvRx8H0ild464-6ZOS7Yz6KPkcGZT9519xo1Dc0Gw3-eWNFtF5YqAiTyEDSVivpV_RkvsPb6jy36h6uYATDiguob5OL2xYc7QbTFwhNHSyaqXgMHEne0ynDaY5MSvll05W8orQ_X6sOVoY3NCy9PVCeKAGMrANlh_KBRTKjD6KFRAWJYXpoorTdbGHz6Hp5dYg6-iFZ_x4BLEkMxtPYvdl1iSJbO-vk88emvLApGT1bM7DoJ8bY4kv-QAwkPhdJFaf4iZk6SkdFo', span: 'aspect-[3/4]' },
    { id: 2, category: 'brand', title: 'Aura Identity', type: 'Identity', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDIjaRrzfqeVKExsHe_0lzcIjrrYsUe6ZD8GVIlWalDFM6ZCNiOWutdSXPhXo9x7AkDZa66gCYOYWSwax4g82RJYBbFV_WgXwSawan5g6K1O6AnZOxT-arCgGiiAoBDqMmWMk_y7PD4sJzFUnT4dSGe6zL0pergmV_RK3rk_it-ivr84YnIP4MATVzFcZ59Sq0-09kShNviSfnI0TCB0gr93YGEIDYEsTAzk8y0uQGpfHpv1PemBs_zgHmBcqLUZhI9YOjVRS-WkIk', span: 'aspect-square' },
    { id: 3, category: 'motion', title: 'Midnight Pulse', type: 'Short Film', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDydmTOUlrOe8FR3GRpaTqZo9FjqgxDPtVIEgs355xdK54qnKZBzdleek360QqF6ZwB6yjKvpNNLwJS1ILnltoVNf2HIdDKP3IKBejLaCqSfPped1Gt0gMambZQbcvXdcQXWhy0iVy9JACBvbkVHhoFukCeQMP29357Bdivkay3FZ8-PWgNG2CahCwOi_Huj-N6kN78EaXhr_96YrcfEbHZm_eyZf39TfKgFyJWq6LVfJkrwp9uxDVVNPj8pFqpODFd5VXXuTgOhYo', span: 'aspect-[3/4] lg:row-span-2' },
    { id: 4, category: 'brand', title: 'Ethos Digital', type: 'Advertising', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAbwEk2K5wQG9v0bSIWKmGGhCONxWsyysikrECjeD1Ap8IvsJsZ6zZlhwYlRWVxrB6vi_KgKA6trQWg1zuliwf61A0gjk46hJ32iDClQMjlKErRzH9ZwI0z8tQf67Z8eU3nxA4_S9Scp1-fAkufmnaojgtszu1kR3j0IXGck16_PIL0G7vlgVzUttIpFDy5rUcx43Ed5jgGk0hj7oq3v0WL2PE3uw9c1Ni8aQ1bamSPwg8-hq4bA4ml_3xk8ZyvgrsGjVqWf0NUJHM', span: 'aspect-video lg:col-span-2' }
  ];

  const allProjects = [...dynamicProjects, ...projects];
  const filteredProjects = filter === 'all' ? allProjects : allProjects.filter(p => p.category === filter);

  return (
    <section className="py-32" id="work">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl font-black mb-4">Selected Stories</h2>
            <p className="text-on-surface-variant text-lg">A visual journey through our latest cinematic creations.</p>
          </motion.div>
          <div className="flex flex-wrap gap-4">
            {[
              { id: 'all', label: 'All Projects' },
              { id: 'brand', label: 'Brand Identity' },
              { id: 'motion', label: 'Motion Graphics' },
              { id: 'vfx', label: 'VFX' },
              { id: 'sound', label: 'Sound Design' },
              { id: 'instagram', label: 'Instagram' },
              { id: 'youtube', label: 'YouTube' }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`px-8 py-3 rounded-full font-bold transition-all ${filter === cat.id ? 'bg-on-surface text-surface' : 'bg-surface-container-high hover:bg-primary-container'}`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5 }}
                className={`group relative ${project.span} rounded-3xl overflow-hidden cursor-pointer`}
              >
                {project.external_link ? (
                  <a href={project.external_link} target="_blank" rel="noreferrer" className="absolute inset-0 z-20" aria-label={`View ${project.title}`}></a>
                ) : null}

                {project.img.match(/\.(mp4|webm|ogg)$/i) || project.img.includes('/video/upload/') ? (
                  <video
                    src={project.img}
                    className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-125 group-hover:rotate-3"
                    loop
                    muted
                    playsInline
                    autoPlay
                  />
                ) : (
                  <img
                    alt={project.title}
                    className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-125 group-hover:rotate-3"
                    src={project.img}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.onerror = null;
                      target.src = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400&auto=format&fit=crop';
                    }}
                  />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-10 pointer-events-none">
                  <span className="text-white/70 font-bold uppercase tracking-widest text-xs mb-4 transform translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
                    {project.type}
                  </span>
                  <h3 className="text-4xl font-black text-white transform translate-y-10 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                    {project.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
