import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { supabase } from '../lib/supabase';
import { Building2, X, ExternalLink, Tag, Briefcase, Film } from 'lucide-react';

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

  // Group company projects by company name
  const companyGroups = allProjects
    .filter((p: any) => p.subcategory === 'company')
    .reduce((groups: { [key: string]: any[] }, project) => {
      const company = project.company_name || 'Other Companies';
      if (!groups[company]) {
        groups[company] = [];
      }
      groups[company].push(project);
      return groups;
    }, {} as { [key: string]: any[] });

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

        {filter === 'company' ? (
          <div className="space-y-20 w-full">
            {Object.keys(companyGroups).length === 0 ? (
              <div className="text-center text-on-surface-variant italic py-10 w-full col-span-full">
                No company projects added yet. Add some in the Admin Panel!
              </div>
            ) : (
              (Object.entries(companyGroups) as [string, any[]][]).map(([companyName, groupProjects]) => (
                <div key={companyName} className="space-y-8">
                  <div className="flex items-center gap-4 border-b border-primary/10 pb-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                      <Building2 size={20} />
                    </div>
                    <h3 className="text-3xl font-black tracking-tight text-on-surface">{companyName}</h3>
                    <span className="bg-primary-container text-primary font-bold text-xs px-3 py-1 rounded-full">
                      {groupProjects.length} {groupProjects.length === 1 ? 'Project' : 'Projects'}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    <AnimatePresence mode="popLayout">
                      {groupProjects.map((project) => (
                        <motion.div
                          layout
                          key={project.id}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          transition={{ duration: 0.5 }}
                          onClick={() => setSelectedProject(project)}
                          className={`group relative ${project.span || 'aspect-[9/16]'} rounded-3xl overflow-hidden cursor-pointer`}
                        >
                          {project.img.match(/\.(mp4|webm|ogg)$/i) || project.img.includes('/video/upload/') ? (
                            <video
                              src={project.img}
                              className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-125 group-hover:rotate-3"
                              loop
                              muted
                              playsInline
                              autoPlay
                              preload="none"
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
              ))
            )}
          </div>
        ) : (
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
        )}

        <AnimatePresence>
          {selectedProject && (
            <motion.div
              className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
            >
              {/* Cinematic backdrop */}
              <div className="absolute inset-0 bg-black/90 backdrop-blur-2xl" />

              <motion.div
                initial={{ scale: 0.94, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.94, opacity: 0, y: 20 }}
                transition={{ type: 'spring', stiffness: 340, damping: 30 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-5xl overflow-hidden rounded-[2rem] shadow-[0_40px_100px_rgba(0,0,0,0.8)] border border-white/[0.07]"
                style={{
                  background: 'linear-gradient(145deg, #131313 0%, #0e0e0e 100%)',
                  maxHeight: 'calc(100vh - 3rem)',
                }}
              >
                <div className="flex flex-col lg:flex-row" style={{ height: 'min(88vh, 680px)' }}>

                  {/* ── Media Panel ── */}
                  <div className="relative bg-[#080808] flex-1 min-h-[260px] overflow-hidden">
                    {selectedProject.img.match(/\.(mp4|webm|ogg)$/i) || selectedProject.img.includes('/video/upload/') ? (
                      <video
                        src={selectedProject.img}
                        className="w-full h-full object-cover"
                        controls
                        autoPlay
                        playsInline
                      />
                    ) : (
                      <img
                        src={selectedProject.img}
                        alt={selectedProject.title}
                        className="w-full h-full object-cover"
                      />
                    )}
                    {/* Edge vignette gradients */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/50 pointer-events-none" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

                    {/* Type pill */}
                    <div className="absolute top-4 left-4 inline-flex items-center gap-2 bg-black/60 backdrop-blur-md border border-white/[0.12] px-3 py-1.5 rounded-full">
                      <Film size={11} className="text-white/60" />
                      <span className="text-[10px] uppercase tracking-[0.22em] font-bold text-white/70">
                        {selectedProject.type}
                      </span>
                    </div>
                  </div>

                  {/* ── Info Panel ── */}
                  <div
                    className="w-full lg:w-[380px] shrink-0 flex flex-col overflow-y-auto"
                    style={{ background: 'linear-gradient(170deg, #181818 0%, #101010 100%)' }}
                  >
                    {/* Top bar: close button */}
                    <div className="flex items-center justify-between px-6 pt-5 pb-2 shrink-0 border-b border-white/[0.05]">
                      <span className="text-[10px] uppercase tracking-[0.22em] font-bold text-white/25">
                        Project Details
                      </span>
                      <motion.button
                        whileHover={{ scale: 1.12, rotate: 90 }}
                        whileTap={{ scale: 0.88 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                        onClick={() => setSelectedProject(null)}
                        className="w-8 h-8 flex items-center justify-center rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] text-white/50 hover:text-white transition-colors"
                      >
                        <X size={14} />
                      </motion.button>
                    </div>

                    {/* Scrollable content */}
                    <div className="flex flex-col flex-1 px-6 py-6 gap-5 justify-between">
                      <div className="flex flex-col gap-5">

                        {/* Title */}
                        <div>
                          <h3 className="text-[1.85rem] font-black text-white leading-[1.15] tracking-tight">
                            {selectedProject.title}
                          </h3>
                          <div className="mt-3 h-[2px] w-10 rounded-full"
                            style={{ background: 'linear-gradient(90deg, rgba(255,255,255,0.5), transparent)' }}
                          />
                        </div>

                        {/* Meta badges */}
                        <div className="flex flex-wrap gap-2">
                          {selectedProject.category && (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/[0.06] border border-white/[0.09] text-white/55">
                              <Tag size={9} />
                              {selectedProject.category}
                            </span>
                          )}
                          {selectedProject.subcategory && (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/[0.06] border border-white/[0.09] text-white/55">
                              {selectedProject.subcategory}
                            </span>
                          )}
                        </div>

                        {/* Company card */}
                        {selectedProject.company_name && (
                          <div
                            className="flex items-center gap-3 px-4 py-3 rounded-2xl border border-white/[0.07]"
                            style={{ background: 'rgba(255,255,255,0.025)' }}
                          >
                            <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border border-white/[0.08]"
                              style={{ background: 'rgba(255,255,255,0.05)' }}
                            >
                              <Briefcase size={14} className="text-white/40" />
                            </div>
                            <div>
                              <p className="text-[9px] uppercase tracking-[0.22em] text-white/30 font-bold mb-0.5">Company</p>
                              <p className="text-white/80 font-semibold text-[0.82rem]">{selectedProject.company_name}</p>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Bottom: divider + CTA pushed to bottom */}
                      <div className="flex flex-col gap-4">
                        <div className="h-px bg-white/[0.06]" />
                        {selectedProject.external_link ? (
                          <a
                            href={selectedProject.external_link}
                            target="_blank"
                            rel="noreferrer"
                            className="group flex items-center justify-center gap-2.5 w-full rounded-2xl py-3.5 font-bold text-sm tracking-wide transition-all duration-300 border border-white/[0.14] text-white hover:border-white/25 hover:bg-white/[0.06]"
                            style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.07), rgba(255,255,255,0.03))' }}
                          >
                            <ExternalLink size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            View Project
                          </a>
                        ) : (
                          <div className="flex items-center justify-center gap-2 w-full rounded-2xl py-3.5 font-semibold text-sm border border-white/[0.05] text-white/20 cursor-default select-none">
                            No External Link
                          </div>
                        )}
                      </div>
                    </div>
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
