import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, Building2, Activity, Flame, Hourglass } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface CompanyExperience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  contributions: string[];
  display_order: number;
}

interface UndergoingProject {
  id: string;
  title: string;
  client: string;
  status: 'In Progress' | 'Conceptualization' | 'Post-Production';
  progress: number;
  description: string;
  tech: string[];
  display_order: number;
}

const Experience = () => {
  const [activeTab, setActiveTab] = useState<'experience' | 'undergoing'>('experience');
  const [experiences, setExperiences] = useState<CompanyExperience[]>([]);
  const [undergoingProjects, setUndergoingProjects] = useState<UndergoingProject[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      const [{ data: expData }, { data: projData }] = await Promise.all([
        supabase
          .from('experiences')
          .select('*')
          .order('display_order', { ascending: true }),
        supabase
          .from('undergoing_projects')
          .select('*')
          .order('display_order', { ascending: true }),
      ]);
      setExperiences(expData || []);
      setUndergoingProjects((projData || []) as UndergoingProject[]);
      setIsLoading(false);
    };
    fetchData();
  }, []);

  // Skeleton loader card
  const SkeletonCard = () => (
    <div className="w-full md:w-1/2 bg-surface-container rounded-[2rem] p-8 md:p-10 border border-primary/5 animate-pulse">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 bg-primary/10 rounded-xl" />
        <div className="space-y-2 flex-1">
          <div className="h-3 bg-primary/10 rounded w-1/3" />
          <div className="h-5 bg-primary/10 rounded w-2/3" />
          <div className="h-3 bg-primary/10 rounded w-1/4" />
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-3 bg-primary/5 rounded w-full" />
        <div className="h-3 bg-primary/5 rounded w-5/6" />
        <div className="h-3 bg-primary/5 rounded w-4/6" />
      </div>
    </div>
  );

  return (
    <section className="py-32 bg-surface-container-lowest relative overflow-hidden" id="experience">
      <div className="absolute top-0 right-0 w-96 h-96 signature-gradient opacity-5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 signature-gradient opacity-5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-20">
          <div>
            <h2 className="text-5xl md:text-6xl font-black mb-4 tracking-tight">
              Journey & <span className="text-primary italic">Ventures.</span>
            </h2>
            <p className="text-on-surface-variant text-lg">
              A record of our professional trajectory and ongoing creations.
            </p>
          </div>

          {/* Custom Tabs Toggle */}
          <div className="bg-surface-container-high p-2 rounded-full flex items-center gap-2 border border-primary/5 shadow-inner">
            <button
              onClick={() => setActiveTab('experience')}
              className={`px-8 py-3 rounded-full font-bold transition-all text-sm flex items-center gap-2 ${
                activeTab === 'experience'
                  ? 'bg-on-surface text-surface shadow-md'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <Briefcase size={16} />
              Professional Experience
            </button>
            <button
              onClick={() => setActiveTab('undergoing')}
              className={`px-8 py-3 rounded-full font-bold transition-all text-sm flex items-center gap-2 ${
                activeTab === 'undergoing'
                  ? 'bg-on-surface text-surface shadow-md'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <Activity size={16} />
              Undergoing Projects
            </button>
          </div>
        </div>

        {/* Tab Content rendering */}
        <AnimatePresence mode="wait">
          {activeTab === 'experience' ? (
            <motion.div
              key="experience-timeline"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="max-w-4xl mx-auto relative"
            >
              {/* Vertical timeline spine */}
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary/20 transform -translate-x-1/2 hidden md:block"></div>

              {isLoading ? (
                <div className="space-y-16">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className={`flex flex-col md:flex-row items-stretch gap-8 relative ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                      <div className="w-full md:w-1/2 hidden md:block" />
                      <SkeletonCard />
                    </div>
                  ))}
                </div>
              ) : experiences.length === 0 ? (
                <div className="text-center py-24 text-on-surface-variant">
                  <Briefcase size={48} className="mx-auto mb-4 opacity-20" />
                  <p className="text-lg font-bold">No experience entries yet.</p>
                  <p className="text-sm mt-2 opacity-60">Add entries via the Admin Panel.</p>
                </div>
              ) : (
                <div className="space-y-16">
                  {experiences.map((exp, idx) => (
                    <div
                      key={exp.id}
                      className={`flex flex-col md:flex-row items-stretch gap-8 relative ${
                        idx % 2 === 0 ? 'md:flex-row-reverse' : ''
                      }`}
                    >
                      {/* Timeline Node Point (Desktop only) */}
                      <div className="absolute left-1/2 top-8 w-6 h-6 rounded-full bg-background border-4 border-primary transform -translate-x-1/2 z-10 hidden md:block shadow-md"></div>

                      {/* Timeline side container (width dummy spacer) */}
                      <div className="w-full md:w-1/2 hidden md:block"></div>

                      {/* Card container */}
                      <div className="w-full md:w-1/2 bg-surface-container rounded-[2rem] p-8 md:p-10 border border-primary/5 hover:border-primary/20 shadow-sm hover:shadow-xl transition-all duration-300 group">
                        <div className="flex items-center gap-4 mb-6">
                          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                            <Building2 size={24} />
                          </div>
                          <div>
                            <span className="text-xs uppercase tracking-widest text-primary font-bold">{exp.period}</span>
                            <h3 className="text-2xl font-black text-on-surface leading-tight mt-0.5">{exp.role}</h3>
                            <p className="text-on-surface-variant font-bold text-sm">{exp.company}</p>
                          </div>
                        </div>

                        <p className="text-on-surface-variant leading-relaxed mb-6">{exp.description}</p>

                        <ul className="space-y-3">
                          {exp.contributions.map((bullet, i) => (
                            <li key={i} className="flex gap-3 text-sm text-on-surface-variant leading-relaxed">
                              <span className="text-primary mt-1.5 font-bold">•</span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>

          ) : (
            <motion.div
              key="undergoing-projects"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            >
              {isLoading ? (
                [0, 1, 2].map((i) => (
                  <div key={i} className="bg-surface-container rounded-[2.5rem] p-8 border border-primary/5 animate-pulse">
                    <div className="h-4 bg-primary/10 rounded w-1/2 mb-8" />
                    <div className="h-1.5 bg-primary/10 rounded mb-8" />
                    <div className="h-6 bg-primary/10 rounded w-3/4 mb-2" />
                    <div className="h-3 bg-primary/5 rounded w-1/2 mb-6" />
                    <div className="space-y-2">
                      <div className="h-3 bg-primary/5 rounded" />
                      <div className="h-3 bg-primary/5 rounded w-5/6" />
                    </div>
                  </div>
                ))
              ) : undergoingProjects.length === 0 ? (
                <div className="lg:col-span-3 text-center py-24 text-on-surface-variant">
                  <Activity size={48} className="mx-auto mb-4 opacity-20" />
                  <p className="text-lg font-bold">No ongoing projects yet.</p>
                  <p className="text-sm mt-2 opacity-60">Add entries via the Admin Panel.</p>
                </div>
              ) : (
                undergoingProjects.map((proj, idx) => (
                  <motion.div
                    key={proj.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-surface-container rounded-[2.5rem] p-8 md:p-10 border border-primary/5 hover:border-primary/20 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
                  >
                    <div>
                      {/* Status Badge */}
                      <div className="flex justify-between items-center mb-8">
                        <div className="flex items-center gap-2 px-4 py-1.5 bg-primary/10 rounded-full text-xs font-bold text-primary">
                          {proj.status === 'In Progress' && <Flame size={12} className="animate-pulse" />}
                          {proj.status === 'Conceptualization' && <Hourglass size={12} />}
                          {proj.status === 'Post-Production' && <Activity size={12} />}
                          {proj.status}
                        </div>
                        <span className="text-sm font-black text-on-surface-variant">{proj.progress}%</span>
                      </div>

                      {/* Progress Bar */}
                      <div className="w-full h-1.5 bg-surface-container-high rounded-full mb-8 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${proj.progress}%` }}
                          transition={{ duration: 1, delay: 0.2 }}
                          className="h-full signature-gradient rounded-full"
                        ></motion.div>
                      </div>

                      <h3 className="text-2xl font-black mb-2 text-on-surface group-hover:text-primary transition-colors leading-tight">
                        {proj.title}
                      </h3>
                      <p className="text-sm text-on-surface-variant font-bold mb-6">Client: {proj.client}</p>
                      <p className="text-on-surface-variant leading-relaxed text-sm mb-8">{proj.description}</p>
                    </div>

                    {/* Technology Tags */}
                    <div className="flex flex-wrap gap-2 pt-6 border-t border-primary/5">
                      {proj.tech.map((t, i) => (
                        <span key={i} className="px-3.5 py-1.5 bg-background rounded-full text-xs font-bold text-on-surface-variant">
                          {t}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Experience;
