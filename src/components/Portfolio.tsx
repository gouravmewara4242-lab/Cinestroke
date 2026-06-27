import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { supabase } from '../lib/supabase';

const Portfolio = () => {
  const [filter, setFilter] = useState('all');
  const [dynamicProjects, setDynamicProjects] = useState<any[]>([]);
  const [selectedProject, setSelectedProject] = useState<any | null>(null);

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
          subcategory: item.subcategory || 'independent',
          title: item.title,
          type: item.subcategory === 'company' ? 'Company Work' : 'Independent Work',
          company_name: item.company_name || null,
          img: item.media_url,
          span: 'aspect-[9/16]',
          external_link: item.external_link
        }));
        setDynamicProjects(formatted);
      }
    };
    fetchContent();
  }, []);
  
  const projects = [
    { id: 1, category: 'motion', subcategory: 'independent', title: 'Lumina Flow', type: 'Motion Graphics', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkvRx8H0ild464-6ZOS7Yz6KPkcGZT9519xo1Dc0Gw3-eWNFtF5YqAiTyEDSVivpV_RkvsPb6jy36h6uYATDiguob5OL2xYc7QbTFwhNHSyaqXgMHEne0ynDaY5MSvll05W8orQ_X6sOVoY3NCy9PVCeKAGMrANlh_KBRTKjD6KFRAWJYXpoorTdbGHz6Hp5dYg6-iFZ_x4BLEkMxtPYvdl1iSJbO-vk88emvLApGT1bM7DoJ8bY4kv-QAwkPhdJFaf4iZk6SkdFo', span: 'aspect-[9/16]' },
    { id: 2, category: 'brand', subcategory: 'independent', title: 'Aura Identity', type: 'Identity', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDIjaRrzfqeVKExsHe_0lzcIjrrYsUe6ZD8GVIlWalDFM6ZCNiOWutdSXPhXo9x7AkDZa66gCYOYWSwax4g82RJYBbFV_WgXwSawan5g6K1O6AnZOxT-arCgGiiAoBDqMmWMk_y7PD4sJzFUnT4dSGe6zL0pergmV_RK3rk_it-ivr84YnIP4MATVzFcZ59Sq0-09kShNviSfnI0TCB0gr93YGEIDYEsTAzk8y0uQGpfHpv1PemBs_zgHmBcqLUZhI9YOjVRS-WkIk', span: 'aspect-[9/16]' },
    { id: 3, category: 'motion', subcategory: 'independent', title: 'Midnight Pulse', type: 'Short Film', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDydmTOUlrOe8FR3GRpaTqZo9FjqgxDPtVIEgs355xdK54qnKZBzdleek360QqF6ZwB6yjKvpNNLwJS1ILnltoVNf2HIdDKP3IKBejLaCqSfPped1Gt0gMambZQbcvXdcQXWhy0iVy9JACBvbkVHhoFukCeQMP29357Bdivkay3FZ8-PWgNG2CahCwOi_Huj-N6kN78EaXhr_96YrcfEbHZm_eyZf39TfKgFyJWq6LVfJkrwp9uxDVVNPj8pFqpODFd5VXXuTgOhYo', span: 'aspect-[9/16]' },
    { id: 4, category: 'brand', subcategory: 'independent', title: 'Ethos Digital', type: 'Advertising', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAbwEk2K5wQG9v0bSIWKmGGhCONxWsyysikrECjeD1Ap8IvsJsZ6zZlhwYlRWVxrB6vi_KgKA6trQWg1zuliwf61A0gjk46hJ32iDClQMjlKErRzH9ZwI0z8tQf67Z8eU3nxA4_S9Scp1-fAkufmnaojgtszu1kR3j0IXGck16_PIL0G7vlgVzUttIpFDy5rUcx43Ed5jgGk0hj7oq3v0WL2PE3uw9c1Ni8aQ1bamSPwg8-hq4bA4ml_3xk8ZyvgrsGjVqWf0NUJHM', span: 'aspect-[9/16]' }
  ];

  const allProjects = [...dynamicProjects, ...projects];
  const filteredProjects = filter === 'all'
    ? allProjects
    : filter === 'company'
      ? allProjects.filter((p: any) => p.subcategory === 'company')
      : allProjects.filter((p: any) => p.category === filter);

  return (
    <section className="py-32" id="portfolio">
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
              { id: 'company', label: 'Company Work' },
              { id: 'brand', label: 'Brand Identity' },
              { id: 'motion', label: 'Motion Graphics' },
              { id: 'instagram', label: 'Instagram' }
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
                onClick={() => setSelectedProject(project)}
                className={`group relative ${project.span} rounded-3xl overflow-hidden cursor-pointer`}
              >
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
                  {project.company_name ? (
                    <p className="text-white/85 text-sm font-semibold mb-2 transform translate-y-10 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                      {project.company_name}
                    </p>
                  ) : null}
                  <h3 className="text-4xl font-black text-white transform translate-y-10 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                    {project.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {selectedProject && (
            <motion.div
              className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm p-4 md:p-8 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-3xl bg-surface shadow-2xl border border-white/10"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className="bg-black aspect-[9/16] lg:aspect-auto lg:h-[80vh]">
                    {selectedProject.img.match(/\.(mp4|webm|ogg)$/i) || selectedProject.img.includes('/video/upload/') ? (
                      <video
                        src={selectedProject.img}
                        className="w-full h-full object-contain"
                        controls
                        autoPlay
                        playsInline
                      />
                    ) : (
                      <img
                        src={selectedProject.img}
                        alt={selectedProject.title}
                        className="w-full h-full object-contain"
                      />
                    )}
                  </div>

                  <div className="p-6 md:p-8 flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs uppercase tracking-[0.2em] text-on-surface-variant font-bold">
                        {selectedProject.type}
                      </span>
                      <button
                        onClick={() => setSelectedProject(null)}
                        className="px-3 py-1 rounded-full bg-surface-container text-on-surface-variant hover:bg-surface-container-high transition-colors"
                      >
                        Close
                      </button>
                    </div>

                    <h3 className="text-3xl md:text-4xl font-black text-on-surface leading-tight">
                      {selectedProject.title}
                    </h3>

                    {selectedProject.company_name ? (
                      <p className="text-sm font-semibold text-primary">
                        Company: {selectedProject.company_name}
                      </p>
                    ) : null}

                    <p className="text-sm text-on-surface-variant">
                      Category: {selectedProject.category || 'motion'}
                    </p>

                    {selectedProject.external_link ? (
                      <a
                        href={selectedProject.external_link}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-2 inline-flex w-fit items-center rounded-full bg-on-surface text-surface px-5 py-2 font-bold hover:opacity-90 transition-opacity"
                      >
                        Open External Link
                      </a>
                    ) : null}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Portfolio;
