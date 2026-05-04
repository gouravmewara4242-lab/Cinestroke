import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Star, CheckCircle2, X } from 'lucide-react';
import { supabase } from '../lib/supabase';

const Testimonials = () => {
  const [reviews, setReviews] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newReview, setNewReview] = useState({ name: '', role: '', text: '', rating: 5 });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    const fetchReviews = async () => {
      const { data, error } = await supabase
        .from('user_feedback')
        .select('*')
        .eq('is_approved', true)
        .order('created_at', { ascending: false });
      if (!error && data) {
        setReviews(data);
      }
    };
    fetchReviews();
  }, []);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const { error } = await supabase.from('user_feedback').insert([{
      name: newReview.name,
      role: newReview.role,
      text: newReview.text,
      rating: newReview.rating,
      is_approved: false
    }]);

    setIsSubmitting(false);
    if (!error) {
      setSubmitSuccess(true);
      setTimeout(() => {
        setIsModalOpen(false);
        setSubmitSuccess(false);
        setNewReview({ name: '', role: '', text: '', rating: 5 });
      }, 3000);
    } else {
      console.error("Supabase Error:", error);
      alert(`Failed to submit review: ${error.message || 'Please try again.'}`);
    }
  };

  return (
    <section className="py-32 bg-primary-container/20 overflow-hidden relative">
      <div className="container mx-auto px-6 mb-16 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h2 className="text-5xl font-black mb-4">The Buzz</h2>
          <p className="text-on-surface-variant">Real words from world-class creators.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-primary text-on-primary px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform flex items-center gap-2 shadow-lg"
        >
          <Sparkles size={20} />
          Leave a Review
        </button>
      </div>

      <div className="relative flex overflow-hidden min-h-[300px]">
        {reviews.length === 0 ? (
          <div className="container mx-auto px-6 text-center text-on-surface-variant italic">
            No reviews yet. Be the first to leave one!
          </div>
        ) : (
          <div className="flex animate-scroll-left gap-10 px-5 w-max">
            {[...reviews, ...reviews, ...reviews].map((review, idx) => (
              <div key={idx} className="w-[450px] flex-shrink-0 bg-white p-12 rounded-[3rem] shadow-sm border border-primary/5 hover:shadow-2xl transition-all hover:-translate-y-2">
                <div className="flex gap-1 mb-8 text-primary">
                  {[...Array(review.rating || 5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
                </div>
                <p className="text-xl leading-relaxed mb-10 italic">"{review.text}"</p>
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl">
                    {review.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-bold text-lg">{review.name}</p>
                    <p className="text-on-surface-variant text-sm">{review.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Review Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-surface w-full max-w-lg rounded-[2rem] p-8 relative"
          >
            <button onClick={() => setIsModalOpen(false)} className="absolute top-6 right-6 text-on-surface-variant hover:text-primary">
              <X size={24} />
            </button>

            {submitSuccess ? (
              <div className="text-center py-10">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={40} />
                </div>
                <h3 className="text-2xl font-bold mb-2">Thank You!</h3>
                <p className="text-on-surface-variant">Your feedback has been submitted and is pending approval.</p>
              </div>
            ) : (
              <>
                <h3 className="text-3xl font-black mb-8">Share Your Experience</h3>
                <form onSubmit={handleSubmitReview} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold mb-2">Name *</label>
                      <input required type="text" value={newReview.name} onChange={e => setNewReview({ ...newReview, name: e.target.value })} className="w-full bg-surface-container-low border-0 rounded-xl px-4 py-3" placeholder="John Doe" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2">Role/Company</label>
                      <input type="text" value={newReview.role} onChange={e => setNewReview({ ...newReview, role: e.target.value })} className="w-full bg-surface-container-low border-0 rounded-xl px-4 py-3" placeholder="CEO, Flow State" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2">Rating</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map(star => (
                        <button key={star} type="button" onClick={() => setNewReview({ ...newReview, rating: star })} className="focus:outline-none">
                          <Star size={28} className={star <= newReview.rating ? 'text-primary fill-primary' : 'text-primary/20'} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2">Your Review *</label>
                    <textarea required rows={4} value={newReview.text} onChange={e => setNewReview({ ...newReview, text: e.target.value })} className="w-full bg-surface-container-low border-0 rounded-xl px-4 py-3 resize-none" placeholder="How was your experience working with us?" />
                  </div>
                  <button type="submit" disabled={isSubmitting} className="w-full signature-gradient text-white py-4 rounded-xl font-bold hover:opacity-90 disabled:opacity-50">
                    {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </section>
  );
};

export default Testimonials;
