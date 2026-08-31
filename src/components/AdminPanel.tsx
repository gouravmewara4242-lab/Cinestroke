import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';
import { LogIn, LogOut, Plus, Trash2, Link as LinkIcon, Image as ImageIcon, FileText, CheckCircle2, Activity, Users, Globe, Upload, Loader2, MessageSquare, Check, X, Briefcase, Building2 } from 'lucide-react';

interface ViralContent {
  id: string;
  title: string;
  media_url: string;
  external_link: string;
  created_at: string;
  category: string;
  subcategory: string | null;
  company_name: string | null;
}

interface SiteVisit {
  id: string;
  user_agent: string;
  language: string;
  visited_at: string;
}

interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  contributions: string[];
  display_order: number;
  created_at: string;
}

interface UndergoingProjectEntry {
  id: string;
  title: string;
  client: string;
  status: string;
  progress: number;
  description: string;
  tech: string[];
  display_order: number;
  created_at: string;
}

const AdminPanel = () => {
  const { user, isAdmin, loading, loginWithGoogle, logout } = useAuth();
  const [contentList, setContentList] = useState<ViralContent[]>([]);
  const [visits, setVisits] = useState<SiteVisit[]>([]);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('motion');
  const [subcategory, setSubcategory] = useState('independent');
  const [companyName, setCompanyName] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [externalLink, setExternalLink] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [feedbacks, setFeedbacks] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'analytics' | 'content' | 'feedback' | 'experience'>('analytics');
  const [uploadMode, setUploadMode] = useState<'file' | 'url'>('file');
  const [mediaUrlInput, setMediaUrlInput] = useState('');

  // Experience tab state
  const [experiences, setExperiences] = useState<ExperienceEntry[]>([]);
  const [undergoingProjects, setUndergoingProjects] = useState<UndergoingProjectEntry[]>([]);
  const [expSubTab, setExpSubTab] = useState<'professional' | 'undergoing'>('professional');
  const [expSuccessMsg, setExpSuccessMsg] = useState('');
  const [isExpSubmitting, setIsExpSubmitting] = useState(false);

  // Professional experience form state
  const [expRole, setExpRole] = useState('');
  const [expCompany, setExpCompany] = useState('');
  const [expPeriod, setExpPeriod] = useState('');
  const [expDescription, setExpDescription] = useState('');
  const [expContributions, setExpContributions] = useState('');

  // Undergoing project form state
  const [projTitle, setProjTitle] = useState('');
  const [projClient, setProjClient] = useState('');
  const [projStatus, setProjStatus] = useState('In Progress');
  const [projProgress, setProjProgress] = useState(0);
  const [projDescription, setProjDescription] = useState('');
  const [projTech, setProjTech] = useState('');

  const CLOUDINARY_MAX_IMAGE_BYTES = 10 * 1024 * 1024; // 10MB image upload/compression limit
  const CLOUDINARY_MAX_VIDEO_BYTES = 100 * 1024 * 1024; // 100MB video upload limit

  const compressImageToLimit = async (file: File, maxBytes: number): Promise<File> => {
    if (!file.type.startsWith('image/')) return file;

    const image = await new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = URL.createObjectURL(file);
    });

    let width = image.width;
    let height = image.height;
    let quality = 0.88;
    let attempts = 0;

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return file;

    while (attempts < 8) {
      canvas.width = Math.max(480, Math.round(width));
      canvas.height = Math.max(480, Math.round(height));
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height);

      const blob = await new Promise<Blob | null>((resolve) => {
        canvas.toBlob(resolve, 'image/jpeg', quality);
      });

      if (!blob) break;
      if (blob.size <= maxBytes) {
        URL.revokeObjectURL(image.src);
        return new File([blob], file.name.replace(/\.[^.]+$/, '') + '.jpg', { type: 'image/jpeg' });
      }

      quality = Math.max(0.5, quality - 0.1);
      width *= 0.88;
      height *= 0.88;
      attempts += 1;
    }

    URL.revokeObjectURL(image.src);
    throw new Error('Image is too large even after compression. Please choose a smaller image.');
  };

  const fetchContent = async () => {
    if (!isAdmin) return;
    
    // Fetch content
    const { data: contentData, error: contentError } = await supabase
      .from('viral_content')
      .select('*')
      .order('created_at', { ascending: false });

    if (contentError) {
      console.error('Error fetching content:', contentError);
    } else {
      setContentList(contentData || []);
    }

    // Fetch visits
    const { data: visitData, error: visitError } = await supabase
      .from('site_visits')
      .select('*')
      .order('visited_at', { ascending: false });

    if (visitError) {
      console.error('Error fetching visits:', visitError);
    } else {
      setVisits(visitData || []);
    }

    const { data: feedbackData, error: feedbackError } = await supabase
      .from('user_feedback')
      .select('*')
      .order('created_at', { ascending: false });

    if (!feedbackError && feedbackData) {
      setFeedbacks(feedbackData);
    }

    // Fetch experiences
    const { data: expData, error: expError } = await supabase
      .from('experiences')
      .select('*')
      .order('display_order', { ascending: true });

    if (!expError && expData) {
      setExperiences(expData);
    }

    // Fetch undergoing projects
    const { data: projData, error: projError } = await supabase
      .from('undergoing_projects')
      .select('*')
      .order('display_order', { ascending: true });

    if (!projError && projData) {
      setUndergoingProjects(projData);
    }
  };

  useEffect(() => {
    fetchContent();
  }, [isAdmin]);

  // ── Experience CRUD ────────────────────────────────────────────────────────

  const handleAddExperience = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!expRole || !expCompany || !expPeriod || !expDescription) return;
    setIsExpSubmitting(true);
    try {
      const contributionsArr = expContributions
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);
      const { error } = await supabase.from('experiences').insert([{
        role: expRole.trim(),
        company: expCompany.trim(),
        period: expPeriod.trim(),
        description: expDescription.trim(),
        contributions: contributionsArr,
        display_order: experiences.length,
      }]);
      if (error) throw error;
      setExpSuccessMsg('Experience added!');
      setExpRole(''); setExpCompany(''); setExpPeriod('');
      setExpDescription(''); setExpContributions('');
      fetchContent();
      setTimeout(() => setExpSuccessMsg(''), 3000);
    } catch (err: any) {
      alert(`Failed: ${err.message}`);
    } finally {
      setIsExpSubmitting(false);
    }
  };

  const handleDeleteExperience = async (id: string) => {
    if (!window.confirm('Delete this experience entry?')) return;
    const { error } = await supabase.from('experiences').delete().eq('id', id);
    if (error) { alert('Failed to delete.'); } else { fetchContent(); }
  };

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projTitle || !projClient || !projDescription) return;
    setIsExpSubmitting(true);
    try {
      const techArr = projTech
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const { error } = await supabase.from('undergoing_projects').insert([{
        title: projTitle.trim(),
        client: projClient.trim(),
        status: projStatus,
        progress: projProgress,
        description: projDescription.trim(),
        tech: techArr,
        display_order: undergoingProjects.length,
      }]);
      if (error) throw error;
      setExpSuccessMsg('Project added!');
      setProjTitle(''); setProjClient(''); setProjStatus('In Progress');
      setProjProgress(0); setProjDescription(''); setProjTech('');
      fetchContent();
      setTimeout(() => setExpSuccessMsg(''), 3000);
    } catch (err: any) {
      alert(`Failed: ${err.message}`);
    } finally {
      setIsExpSubmitting(false);
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!window.confirm('Delete this project entry?')) return;
    const { error } = await supabase.from('undergoing_projects').delete().eq('id', id);
    if (error) { alert('Failed to delete.'); } else { fetchContent(); }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || (uploadMode === 'file' && !selectedFile) || (uploadMode === 'url' && !mediaUrlInput)) return;

    setIsSubmitting(true);
    setUploadProgress(10); // Show initial progress
    let uploadedMediaUrl = '';

    try {
      if (uploadMode === 'file' && selectedFile) {
        let uploadFile = selectedFile;

        if (selectedFile.type.startsWith('image/') && selectedFile.size > CLOUDINARY_MAX_IMAGE_BYTES) {
          setUploadProgress(20);
          uploadFile = await compressImageToLimit(selectedFile, CLOUDINARY_MAX_IMAGE_BYTES);
        } else if (selectedFile.type.startsWith('video/') && selectedFile.size > CLOUDINARY_MAX_VIDEO_BYTES) {
          throw new Error('Video is larger than 100MB. Please compress/trim it.');
        }

        // 1. Upload to Cloudinary
        const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
        let uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;
        
        // If user hasn't set the preset, we'll try the key they provided in chat
        if (!uploadPreset || uploadPreset === 'your_upload_preset_here') {
          uploadPreset = '7p67DsV3Ff5f3N5qYF3XFBHizZU'; 
        }

        if (!cloudName || cloudName === 'your_cloud_name_here') {
          alert("Please set your VITE_CLOUDINARY_CLOUD_NAME in the .env file.");
          setIsSubmitting(false);
          return;
        }

        setUploadProgress(30);

        const formData = new FormData();
        formData.append('file', uploadFile);
        formData.append('upload_preset', uploadPreset);

        const cloudinaryRes = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/auto/upload`, {
          method: 'POST',
          body: formData,
        });

        const cloudinaryData = await cloudinaryRes.json();
        
        if (!cloudinaryRes.ok) {
          throw new Error(cloudinaryData.error?.message || 'Failed to upload to Cloudinary');
        }

        uploadedMediaUrl = cloudinaryData.secure_url;
      } else {
        uploadedMediaUrl = mediaUrlInput.trim();
      }
      setUploadProgress(80);

      // 2. Save to Supabase
      const { error } = await supabase
        .from('viral_content')
        .insert([
          {
            title,
            category,
            subcategory,
            company_name: subcategory === 'company' ? companyName.trim() || null : null,
            media_url: uploadedMediaUrl,
            external_link: externalLink || null,
          }
        ]);

      if (error) throw error;

      setUploadProgress(100);
      setSuccessMsg('Successfully published content!');
      setTitle('');
      setCategory('motion');
      setSubcategory('independent');
      setCompanyName('');
      setSelectedFile(null);
      setMediaUrlInput('');
      setExternalLink('');
      fetchContent();
      
      setTimeout(() => {
        setSuccessMsg('');
        setUploadProgress(0);
      }, 3000);

    } catch (err: any) {
      console.error('Error in upload process:', err);
      alert(`Upload Failed: ${err.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this content?')) return;
    
    const { error } = await supabase
      .from('viral_content')
      .delete()
      .eq('id', id);
      
    if (error) {
      console.error('Error deleting content:', error);
      alert('Failed to delete content.');
    } else {
      fetchContent();
    }
  };

  const handleApproveFeedback = async (id: string, currentStatus: boolean) => {
    const { error } = await supabase
      .from('user_feedback')
      .update({ is_approved: !currentStatus })
      .eq('id', id);
    if (!error) fetchContent();
  };

  const handleDeleteFeedback = async (id: string) => {
    if (!window.confirm('Delete this feedback?')) return;
    const { error } = await supabase.from('user_feedback').delete().eq('id', id);
    if (!error) fetchContent();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-surface flex flex-col items-center justify-center p-6">
        <div className="max-w-md w-full bg-surface-container-high p-10 rounded-[2rem] text-center shadow-xl">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <LogIn className="text-primary" size={40} />
          </div>
          <h2 className="text-3xl font-black mb-4">Admin Access</h2>
          <p className="text-on-surface-variant mb-8">Please log in with your authorized Google account to access the admin panel.</p>
          <button
            onClick={loginWithGoogle}
            className="w-full signature-gradient text-white px-6 py-4 rounded-full font-bold shadow-lg hover:-translate-y-1 transition-all flex items-center justify-center gap-2"
          >
            Sign in with Google
          </button>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-surface flex flex-col items-center justify-center p-6">
        <div className="max-w-md w-full bg-surface-container-high p-10 rounded-[2rem] text-center shadow-xl border border-error/20">
          <h2 className="text-3xl font-black text-error mb-4">Access Denied</h2>
          <p className="text-on-surface-variant mb-8">Your account ({user.email}) does not have administrator privileges.</p>
          <button
            onClick={logout}
            className="w-full bg-surface-container text-on-surface px-6 py-4 rounded-full font-bold hover:bg-surface-container-highest transition-all flex items-center justify-center gap-2"
          >
            <LogOut size={20} /> Sign Out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface pb-20">
      {/* Admin Navbar */}
      <div className="bg-surface-container-high sticky top-0 z-50 shadow-sm border-b border-primary/5">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-black text-primary">Cinestroke Admin</h1>
          <div className="flex items-center gap-4">
            <span className="text-on-surface-variant hidden sm:inline-block">{user.email}</span>
            <button
              onClick={logout}
              className="bg-surface-container text-error px-4 py-2 rounded-full font-bold hover:bg-error hover:text-white transition-all flex items-center gap-2 text-sm"
            >
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 mt-10">
        
        {/* Tabs */}
        <div className="flex flex-wrap gap-4 mb-8 border-b border-primary/10 pb-4">
          <button onClick={() => setActiveTab('analytics')} className={`font-bold px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${activeTab === 'analytics' ? 'bg-primary text-white' : 'text-on-surface-variant hover:bg-surface-container'}`}>
            <Activity size={18} /> Analytics
          </button>
          <button onClick={() => setActiveTab('content')} className={`font-bold px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${activeTab === 'content' ? 'bg-primary text-white' : 'text-on-surface-variant hover:bg-surface-container'}`}>
            <ImageIcon size={18} /> Portfolio Content
          </button>
          <button onClick={() => setActiveTab('feedback')} className={`font-bold px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${activeTab === 'feedback' ? 'bg-primary text-white' : 'text-on-surface-variant hover:bg-surface-container'}`}>
            <MessageSquare size={18} /> User Feedback {feedbacks.filter(f => !f.is_approved).length > 0 && <span className="bg-error text-white text-xs px-2 py-0.5 rounded-full">{feedbacks.filter(f => !f.is_approved).length}</span>}
          </button>
          <button onClick={() => setActiveTab('experience')} className={`font-bold px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${activeTab === 'experience' ? 'bg-primary text-white' : 'text-on-surface-variant hover:bg-surface-container'}`}>
            <Briefcase size={18} /> Experience
          </button>
        </div>

        {activeTab === 'analytics' && (
        <div className="bg-surface-container-low p-8 rounded-[2rem] mb-10 shadow-sm border border-primary/5">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-on-surface">
            <Activity className="text-primary" /> Site Analytics
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-surface p-6 rounded-2xl flex items-center gap-4 border border-primary/5">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                <Users size={24} />
              </div>
              <div>
                <p className="text-sm text-on-surface-variant font-medium">Total Unique Visits</p>
                <p className="text-3xl font-black">{visits.length}</p>
              </div>
            </div>
            <div className="bg-surface p-6 rounded-2xl flex items-center gap-4 border border-primary/5">
              <div className="w-12 h-12 bg-secondary/10 text-secondary rounded-full flex items-center justify-center">
                <Globe size={24} />
              </div>
              <div>
                <p className="text-sm text-on-surface-variant font-medium">Recent Traffic</p>
                <p className="text-3xl font-black">
                  {visits.filter(v => new Date(v.visited_at).getTime() > Date.now() - 24*60*60*1000).length} <span className="text-sm text-on-surface-variant font-normal">today</span>
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-surface rounded-2xl overflow-hidden border border-primary/5">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-surface-container-high text-on-surface-variant uppercase font-bold text-xs tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Time</th>
                    <th className="px-6 py-4">Language</th>
                    <th className="px-6 py-4">Browser/OS (User Agent)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-primary/5">
                  {visits.slice(0, 5).map((visit) => (
                    <tr key={visit.id} className="hover:bg-surface-container transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap text-on-surface font-medium">
                        {new Date(visit.visited_at).toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-on-surface-variant">
                        {visit.language || 'Unknown'}
                      </td>
                      <td className="px-6 py-4 text-on-surface-variant truncate max-w-xs" title={visit.user_agent}>
                        {visit.user_agent}
                      </td>
                    </tr>
                  ))}
                  {visits.length === 0 && (
                    <tr>
                      <td colSpan={3} className="px-6 py-8 text-center text-on-surface-variant">
                        No visits recorded yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        )}

        {activeTab === 'content' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Form Section */}
        <div className="lg:col-span-1">
          <div className="bg-surface-container p-8 rounded-[2rem] shadow-sm sticky top-24">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Plus className="text-primary" /> Add Viral Content
            </h2>
            
            {successMsg && (
              <div className="mb-6 p-4 bg-primary-container text-on-primary-container rounded-xl flex items-center gap-2 text-sm font-bold">
                <CheckCircle2 size={16} /> {successMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-on-surface-variant mb-1 flex items-center gap-1">
                  <FileText size={14} /> Title / Details
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-surface border border-primary/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  placeholder="e.g. 1M Views Aesthetic Reel"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-on-surface-variant mb-1 flex items-center gap-1">
                  <FileText size={14} /> Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-surface border border-primary/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none"
                >
                  <option value="brand">Brand Identity</option>
                  <option value="motion">Motion Graphics</option>
                  <option value="vfx">VFX</option>
                  <option value="sound">Sound Design</option>
                  <option value="instagram">Instagram</option>
                  <option value="youtube">YouTube Client Content</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-on-surface-variant mb-1 flex items-center gap-1">
                  <FileText size={14} /> Work Subcategory
                </label>
                <select
                  value={subcategory}
                  onChange={(e) => setSubcategory(e.target.value)}
                  className="w-full bg-surface border border-primary/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none"
                >
                  <option value="independent">Independent Work</option>
                  <option value="company">Company Work</option>
                </select>
              </div>
              {subcategory === 'company' && (
                <div>
                  <label className="block text-sm font-medium text-on-surface-variant mb-1 flex items-center gap-1">
                    <FileText size={14} /> Company Name
                  </label>
                  <input
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full bg-surface border border-primary/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    placeholder="e.g. Adobe, TCS, Zomato"
                  />
                </div>
              )}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-sm font-medium text-on-surface-variant flex items-center gap-1">
                    {uploadMode === 'file' ? <Upload size={14} /> : <LinkIcon size={14} />} 
                    Media Selection
                  </label>
                  <div className="flex gap-2 bg-surface-container rounded-lg p-0.5 text-xs">
                    <button
                      type="button"
                      onClick={() => setUploadMode('file')}
                      className={`px-3 py-1.5 rounded-md font-bold transition-all ${uploadMode === 'file' ? 'bg-surface text-primary shadow-sm' : 'text-on-surface-variant'}`}
                    >
                      Upload File
                    </button>
                    <button
                      type="button"
                      onClick={() => setUploadMode('url')}
                      className={`px-3 py-1.5 rounded-md font-bold transition-all ${uploadMode === 'url' ? 'bg-surface text-primary shadow-sm' : 'text-on-surface-variant'}`}
                    >
                      Paste URL
                    </button>
                  </div>
                </div>

                {uploadMode === 'file' ? (
                  <div className="relative border-2 border-dashed border-primary/20 rounded-xl p-6 hover:bg-primary/5 transition-colors group text-center cursor-pointer">
                    <input
                      type="file"
                      required={uploadMode === 'file'}
                      accept="video/*,image/*"
                      onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    />
                    <div className="flex flex-col items-center justify-center gap-2 pointer-events-none">
                      <div className="w-10 h-10 bg-primary/10 text-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Upload size={20} />
                      </div>
                      {selectedFile ? (
                        <div className="text-sm font-bold text-primary truncate max-w-full px-4">
                          {selectedFile.name}
                        </div>
                      ) : (
                        <>
                          <p className="text-sm font-medium text-on-surface">Click to browse or drag file here</p>
                          <p className="text-xs text-on-surface-variant">Images (Max 10MB), Videos (Max 100MB)</p>
                        </>
                      )}
                    </div>
                  </div>
                ) : (
                  <div>
                    <input
                      type="url"
                      required={uploadMode === 'url'}
                      value={mediaUrlInput}
                      onChange={(e) => setMediaUrlInput(e.target.value)}
                      className="w-full bg-surface border border-primary/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm"
                      placeholder="Paste direct Cloudinary URL or raw MP4 URL"
                    />
                    <p className="text-xs text-on-surface-variant mt-2 px-1">
                      💡 Tip: For large videos (more than 10MB), upload them directly to your Cloudinary Media Library dashboard, and paste the direct video file URL here.
                    </p>
                  </div>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-on-surface-variant mb-1 flex items-center gap-1">
                  <LinkIcon size={14} /> External Link (Optional)
                </label>
                <input
                  type="url"
                  value={externalLink}
                  onChange={(e) => setExternalLink(e.target.value)}
                  className="w-full bg-surface border border-primary/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  placeholder="https://instagram.com/..."
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full signature-gradient text-white px-6 py-4 rounded-xl font-bold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" /> 
                    {uploadProgress > 0 ? `Uploading... ${uploadProgress}%` : 'Processing...'}
                  </>
                ) : (
                  'Publish Content'
                )}
              </button>
            </form>
            
            {/* Progress Bar */}
            {isSubmitting && uploadProgress > 0 && (
              <div className="mt-4 w-full bg-surface-container rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-primary h-full transition-all duration-300 ease-out"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            )}
          </div>
        </div>

        {/* List Section */}
        <div className="lg:col-span-2">
          <div className="bg-surface-container-low p-8 rounded-[2rem] min-h-[500px]">
            <h2 className="text-xl font-bold mb-6">Published Content ({contentList.length})</h2>
            
            {contentList.length === 0 ? (
              <div className="text-center py-20 text-on-surface-variant border-2 border-dashed border-primary/10 rounded-2xl">
                No viral content found. Add some using the form!
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {contentList.map((item) => (
                  <div key={item.id} className="bg-surface rounded-2xl overflow-hidden shadow-sm group">
                    <div className="aspect-[9/16] bg-surface-container relative overflow-hidden group/media">
                      {item.media_url.match(/\.(mp4|webm|ogg)$/i) || item.media_url.includes('/video/upload/') ? (
                        <video 
                          src={item.media_url} 
                          className="w-full h-full object-cover"
                          loop 
                          muted 
                          playsInline 
                          autoPlay 
                        />
                      ) : (
                        <img 
                          src={item.media_url} 
                          alt={item.title} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          onError={(e) => { 
                            const target = e.target as HTMLImageElement;
                            target.onerror = null;
                            target.src = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400&auto=format&fit=crop';
                          }}
                        />
                      )}
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="absolute top-3 right-3 w-8 h-8 bg-error/90 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-error hover:scale-110 shadow-sm"
                        title="Delete"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <div className="p-4">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-bold text-on-surface truncate" title={item.title}>{item.title}</h3>
                        <span className="text-[10px] uppercase tracking-wider font-bold bg-primary/10 text-primary px-2 py-0.5 rounded-sm whitespace-nowrap">
                          {item.category || 'motion'}
                        </span>
                      </div>
                      <div className="mt-2 flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] uppercase tracking-wider font-bold bg-secondary/10 text-secondary px-2 py-0.5 rounded-sm">
                          {item.subcategory || 'independent'}
                        </span>
                        {item.subcategory === 'company' && item.company_name && (
                          <span className="text-[10px] uppercase tracking-wider font-bold bg-tertiary/10 text-tertiary px-2 py-0.5 rounded-sm">
                            {item.company_name}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-on-surface-variant mt-1">
                        {new Date(item.created_at).toLocaleDateString()}
                      </p>
                      {item.external_link && (
                        <a 
                          href={item.external_link} 
                          target="_blank" 
                          rel="noreferrer"
                          className="mt-3 text-sm text-primary flex items-center gap-1 hover:underline w-fit"
                        >
                          <LinkIcon size={12} /> View Link
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        </div>
        )}

        {activeTab === 'feedback' && (
          <div className="bg-surface-container-low p-8 rounded-[2rem] mb-10 shadow-sm border border-primary/5">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-on-surface">
              <MessageSquare className="text-primary" /> Manage User Feedback
            </h2>
            <div className="bg-surface rounded-2xl overflow-hidden border border-primary/5">
              <table className="w-full text-left text-sm">
                <thead className="bg-surface-container text-on-surface-variant uppercase text-xs font-bold">
                  <tr>
                    <th className="px-6 py-4">Name &amp; Role</th>
                    <th className="px-6 py-4">Rating</th>
                    <th className="px-6 py-4">Review</th>
                    <th className="px-6 py-4 text-center">Status</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-primary/5">
                  {feedbacks.length === 0 ? (
                    <tr><td colSpan={5} className="px-6 py-8 text-center text-on-surface-variant">No feedback received yet.</td></tr>
                  ) : (
                    feedbacks.map((f, idx) => (
                      <tr key={idx} className="hover:bg-surface-container/50 transition-colors">
                        <td className="px-6 py-4">
                          <p className="font-bold">{f.name}</p>
                          <p className="text-xs text-on-surface-variant">{f.role}</p>
                        </td>
                        <td className="px-6 py-4 text-primary font-bold">{f.rating} / 5</td>
                        <td className="px-6 py-4 max-w-xs truncate" title={f.text}>{f.text}</td>
                        <td className="px-6 py-4 text-center">
                          {f.is_approved ? (
                            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">Live</span>
                          ) : (
                            <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold">Pending</span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-right flex justify-end gap-2">
                          <button onClick={() => handleApproveFeedback(f.id, f.is_approved)} className={`p-2 rounded-lg ${f.is_approved ? 'bg-surface-container text-on-surface hover:bg-surface-container-highest' : 'bg-primary/10 text-primary hover:bg-primary hover:text-white'} transition-colors`} title={f.is_approved ? 'Hide' : 'Approve'}>
                            {f.is_approved ? <X size={16} /> : <Check size={16} />}
                          </button>
                          <button onClick={() => handleDeleteFeedback(f.id)} className="p-2 bg-error/10 text-error rounded-lg hover:bg-error hover:text-white transition-colors" title="Delete">
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── EXPERIENCE TAB ─────────────────────────────────────────────── */}
        {activeTab === 'experience' && (
          <div className="space-y-10">

            {/* Sub-tab toggle */}
            <div className="flex gap-3">
              <button
                onClick={() => setExpSubTab('professional')}
                className={`font-bold px-5 py-2.5 rounded-full text-sm flex items-center gap-2 transition-all ${expSubTab === 'professional' ? 'bg-on-surface text-surface shadow' : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'}`}
              >
                <Briefcase size={15} /> Professional Experience
              </button>
              <button
                onClick={() => setExpSubTab('undergoing')}
                className={`font-bold px-5 py-2.5 rounded-full text-sm flex items-center gap-2 transition-all ${expSubTab === 'undergoing' ? 'bg-on-surface text-surface shadow' : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'}`}
              >
                <Activity size={15} /> Undergoing Projects
              </button>
            </div>

            {/* Success banner */}
            {expSuccessMsg && (
              <div className="p-4 bg-primary-container text-on-primary-container rounded-xl flex items-center gap-2 text-sm font-bold">
                <CheckCircle2 size={16} /> {expSuccessMsg}
              </div>
            )}

            {/* ── PROFESSIONAL EXPERIENCE sub-tab ── */}
            {expSubTab === 'professional' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

                {/* Form */}
                <div className="lg:col-span-1">
                  <div className="bg-surface-container p-8 rounded-[2rem] shadow-sm sticky top-24">
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                      <Plus className="text-primary" /> Add Experience
                    </h2>
                    <form onSubmit={handleAddExperience} className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-on-surface-variant mb-1">Role / Position</label>
                        <input
                          type="text" required value={expRole} onChange={(e) => setExpRole(e.target.value)}
                          className="w-full bg-surface border border-primary/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                          placeholder="e.g. Lead Motion Designer"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-on-surface-variant mb-1">Company</label>
                        <input
                          type="text" required value={expCompany} onChange={(e) => setExpCompany(e.target.value)}
                          className="w-full bg-surface border border-primary/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                          placeholder="e.g. PixelForge Studios"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-on-surface-variant mb-1">Period</label>
                        <input
                          type="text" required value={expPeriod} onChange={(e) => setExpPeriod(e.target.value)}
                          className="w-full bg-surface border border-primary/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                          placeholder="e.g. 2024 - Present"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-on-surface-variant mb-1">Description</label>
                        <textarea
                          required value={expDescription} onChange={(e) => setExpDescription(e.target.value)} rows={3}
                          className="w-full bg-surface border border-primary/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
                          placeholder="Brief overview of the role..."
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-on-surface-variant mb-1">
                          Contributions <span className="text-xs text-on-surface-variant/60">(one per line)</span>
                        </label>
                        <textarea
                          value={expContributions} onChange={(e) => setExpContributions(e.target.value)} rows={4}
                          className="w-full bg-surface border border-primary/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none text-sm"
                          placeholder={"Led a team of 5 designers\nReduced render times by 30%\nDesigned viral reels..."}
                        />
                      </div>
                      <button
                        type="submit" disabled={isExpSubmitting}
                        className="w-full signature-gradient text-white px-6 py-4 rounded-xl font-bold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        {isExpSubmitting ? <><Loader2 size={18} className="animate-spin" /> Saving...</> : 'Add Experience'}
                      </button>
                    </form>
                  </div>
                </div>

                {/* List */}
                <div className="lg:col-span-2">
                  <div className="bg-surface-container-low p-8 rounded-[2rem] min-h-[400px]">
                    <h2 className="text-xl font-bold mb-6">Professional Experiences ({experiences.length})</h2>
                    {experiences.length === 0 ? (
                      <div className="text-center py-20 text-on-surface-variant border-2 border-dashed border-primary/10 rounded-2xl">
                        No experiences added yet. Use the form to add entries!
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {experiences.map((exp) => (
                          <div key={exp.id} className="bg-surface rounded-2xl p-6 border border-primary/5 hover:border-primary/20 transition-all group">
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex items-center gap-4 flex-1 min-w-0">
                                <div className="w-11 h-11 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0">
                                  <Building2 size={20} />
                                </div>
                                <div className="min-w-0">
                                  <p className="font-black text-on-surface truncate">{exp.role}</p>
                                  <p className="text-sm font-bold text-on-surface-variant">{exp.company}</p>
                                  <p className="text-xs text-primary font-bold mt-0.5">{exp.period}</p>
                                </div>
                              </div>
                              <button
                                onClick={() => handleDeleteExperience(exp.id)}
                                className="p-2 bg-error/10 text-error rounded-lg hover:bg-error hover:text-white transition-colors opacity-0 group-hover:opacity-100 shrink-0"
                                title="Delete"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                            <p className="text-sm text-on-surface-variant mt-3 leading-relaxed line-clamp-2">{exp.description}</p>
                            {exp.contributions.length > 0 && (
                              <ul className="mt-3 space-y-1">
                                {exp.contributions.slice(0, 2).map((c, i) => (
                                  <li key={i} className="text-xs text-on-surface-variant flex gap-2">
                                    <span className="text-primary font-bold mt-0.5">•</span><span className="line-clamp-1">{c}</span>
                                  </li>
                                ))}
                                {exp.contributions.length > 2 && (
                                  <li className="text-xs text-on-surface-variant/60 pl-4">+{exp.contributions.length - 2} more...</li>
                                )}
                              </ul>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

              </div>
            )}

            {/* ── UNDERGOING PROJECTS sub-tab ── */}
            {expSubTab === 'undergoing' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

                {/* Form */}
                <div className="lg:col-span-1">
                  <div className="bg-surface-container p-8 rounded-[2rem] shadow-sm sticky top-24">
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                      <Plus className="text-primary" /> Add Project
                    </h2>
                    <form onSubmit={handleAddProject} className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-on-surface-variant mb-1">Project Title</label>
                        <input
                          type="text" required value={projTitle} onChange={(e) => setProjTitle(e.target.value)}
                          className="w-full bg-surface border border-primary/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                          placeholder="e.g. Cinematic Title Intro"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-on-surface-variant mb-1">Client</label>
                        <input
                          type="text" required value={projClient} onChange={(e) => setProjClient(e.target.value)}
                          className="w-full bg-surface border border-primary/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                          placeholder="e.g. Nebula Film Studio"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-on-surface-variant mb-1">Status</label>
                        <select
                          value={projStatus} onChange={(e) => setProjStatus(e.target.value)}
                          className="w-full bg-surface border border-primary/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none"
                        >
                          <option value="In Progress">In Progress</option>
                          <option value="Conceptualization">Conceptualization</option>
                          <option value="Post-Production">Post-Production</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-on-surface-variant mb-1">Progress: {projProgress}%</label>
                        <input
                          type="range" min={0} max={100} value={projProgress} onChange={(e) => setProjProgress(Number(e.target.value))}
                          className="w-full accent-primary"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-on-surface-variant mb-1">Description</label>
                        <textarea
                          required value={projDescription} onChange={(e) => setProjDescription(e.target.value)} rows={3}
                          className="w-full bg-surface border border-primary/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
                          placeholder="Describe what the project is about..."
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-on-surface-variant mb-1">
                          Tech Stack <span className="text-xs text-on-surface-variant/60">(comma-separated)</span>
                        </label>
                        <input
                          type="text" value={projTech} onChange={(e) => setProjTech(e.target.value)}
                          className="w-full bg-surface border border-primary/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                          placeholder="After Effects, Cinema 4D, Redshift"
                        />
                      </div>
                      <button
                        type="submit" disabled={isExpSubmitting}
                        className="w-full signature-gradient text-white px-6 py-4 rounded-xl font-bold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        {isExpSubmitting ? <><Loader2 size={18} className="animate-spin" /> Saving...</> : 'Add Project'}
                      </button>
                    </form>
                  </div>
                </div>

                {/* List */}
                <div className="lg:col-span-2">
                  <div className="bg-surface-container-low p-8 rounded-[2rem] min-h-[400px]">
                    <h2 className="text-xl font-bold mb-6">Undergoing Projects ({undergoingProjects.length})</h2>
                    {undergoingProjects.length === 0 ? (
                      <div className="text-center py-20 text-on-surface-variant border-2 border-dashed border-primary/10 rounded-2xl">
                        No projects added yet. Use the form to add entries!
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {undergoingProjects.map((proj) => (
                          <div key={proj.id} className="bg-surface rounded-2xl p-6 border border-primary/5 hover:border-primary/20 transition-all group">
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 flex-wrap mb-2">
                                  <span className="text-xs font-bold bg-primary/10 text-primary px-3 py-1 rounded-full">{proj.status}</span>
                                  <span className="text-xs font-bold text-on-surface-variant">{proj.progress}%</span>
                                </div>
                                <p className="font-black text-on-surface truncate">{proj.title}</p>
                                <p className="text-sm font-bold text-on-surface-variant">Client: {proj.client}</p>
                              </div>
                              <button
                                onClick={() => handleDeleteProject(proj.id)}
                                className="p-2 bg-error/10 text-error rounded-lg hover:bg-error hover:text-white transition-colors opacity-0 group-hover:opacity-100 shrink-0"
                                title="Delete"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                            {/* Progress bar */}
                            <div className="mt-3 w-full h-1.5 bg-surface-container rounded-full overflow-hidden">
                              <div className="h-full signature-gradient rounded-full transition-all" style={{ width: `${proj.progress}%` }} />
                            </div>
                            <p className="text-sm text-on-surface-variant mt-3 leading-relaxed line-clamp-2">{proj.description}</p>
                            {proj.tech.length > 0 && (
                              <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-primary/5">
                                {proj.tech.map((t, i) => (
                                  <span key={i} className="text-xs bg-surface-container-high text-on-surface-variant px-2.5 py-1 rounded-full font-bold">{t}</span>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
};

export default AdminPanel;
