/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, MessageSquare, Star, Smile, CheckCircle2, ThumbsUp } from 'lucide-react';
import { Review } from '../types';

interface TribeViewProps {
  reviews: Review[];
  onAddReview: (review: Review) => void;
}

export const TribeView: React.FC<TribeViewProps> = ({ reviews, onAddReview }) => {
  // Add review form state
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('Smoky');
  const [likedReviews, setLikedReviews] = useState<Record<string, boolean>>({});

  const presetTags = ['Smoky', 'Spicy', 'LateNight', 'SecretSauce', 'Vibe', 'JuicyPatty'];

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;

    // Standard avatars list for newly submitted reviews
    const placeholderAvatars = [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDlMZhXMEPeaDMbODu_1EVnQoWIFfKTv_ostq-weKgf1KFM1lgAo6Ue4q7k210vzA_zA01fxE8YQjF8y4K9KXy223E0PsZgLzP8SGxzNMda65D29SQvyuzq8Q2rzom5wUX6tIKw_0AjbJyEVSxXUhWSc-1fcsHXK_GzqUZNrjdN-VECmpudCVx2RsraQsa9cE9W2S5cSiUB05g3AxNwzG8D9BObW5LWi1PWc9FKLSpFYYjrWfPkVKcaAo3DBNjvwOqMvaSidyBj13Q',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB6dPFsRySsvPhcqlsCzfaNQb0aLq7v88YHIFa5wa6k2t6S27bVpgXdTl6oAaFQcWnAtctWOkpbmuiTSxvf_8cfNu3luY6KoV-nE9L0Ya4pimntis2LEH5VSS7DSZVoTSd4K-g_osYrAKmAPOQpdd_CoiV8vezYsoi_0Mpno3DUBY1aPqi8SYIplZxjU464Mnc55Ms4OSby1GzX8RebnwfRlsQY5IqiWCcVk9pvNSqfa5gXi5ERADoG07ehMJjJ1ubP5Cwy6DwIeY4',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAeQDomT_cY5OlyRP_Ku33_LLpMrmhqxYozTL9pgnjN_d7bMv_LbDsN8JmrGg96A-w0K2JyXYtQ5c01T3ufHP3wvJlq09Ji1Dzn0TRN4QSnB68lZLj0K8a6BJ15CgHzV_P2dVUDUQxQOfvcpMU756qt70Djcu3Ufk1UQ3WMjYVloi9rnb9qwbijJ_lvRTyUgCAvLcJbjAZJ_lX1bO5Vu-D0X9kcF5CK0RULe71goqhqIztNtrSFueJqNr_nVP46P1l5XeM0lqFo_a0'
    ];
    const randomAvatar = placeholderAvatars[Math.floor(Math.random() * placeholderAvatars.length)];

    const newReview: Review = {
      id: `rev-dyn-${Date.now()}`,
      name,
      avatar: randomAvatar,
      rating,
      text,
      time: 'Just now',
      tags: selectedTag ? [selectedTag] : undefined,
      isVerified: true
    };

    onAddReview(newReview);

    // Reset controls
    setName('');
    setText('');
    setRating(5);
  };

  const handleToggleLike = (id: string) => {
    setLikedReviews(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div className="relative pt-24 pb-24 md:pb-12 max-w-7xl mx-auto px-6 text-left" id="tribe-view-container">
      
      {/* Intro Header titles */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
        <div className="space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-primary flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-brand-orange animate-spin" /> Guest Feedbacks
          </span>
          <h1 className="font-headline text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            WHAT OUR <span className="text-brand-orange">TRIBE SAYS</span>
          </h1>
          <p className="text-on-surface-variant font-sans text-sm md:text-base max-w-xl leading-relaxed">
            Smook is built on absolute transparency. Check out honest feedback, captured meals, and spicy comments from backyard fire lovers worldwide.
          </p>
        </div>

        <div className="px-4 py-3 rounded-xl bg-surface-container-low border border-white/5 flex items-center gap-4 text-xs font-headline font-bold">
          <div>
            <span className="text-white block font-extrabold text-lg leading-none">4.9★</span>
            <span className="text-neutral-500 text-[10px] uppercase font-sans mt-1 inline-block">1.2K+ Submits</span>
          </div>
          <div className="h-8 w-px bg-white/10" />
          <p className="text-neutral-400 font-sans max-w-[124px] leading-tight">
            Verified aggregate guest satisfaction average metrics.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column Guest masonry list */}
        <div className="lg:col-span-8 space-y-6" id="masonry-testimonial-col">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-surface-container-low border border-white/5 rounded-2xl p-5 md:p-6 hover:border-brand-primary/20 transition-all duration-300 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  {/* Avatar and name info */}
                  <div className="flex justify-between items-start">
                    <div className="flex gap-3 items-center">
                      <img 
                        src={rev.avatar} 
                        alt={rev.name} 
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-full object-cover shrink-0 border border-brand-primary/20"
                      />
                      <div className="text-left leading-tight">
                        <h4 className="font-headline text-sm font-bold text-white flex items-center gap-1.5">
                          {rev.name}
                          {rev.isVerified && (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 fill-emerald-950/20" title="Verified Guest" />
                          )}
                        </h4>
                        <span className="text-[10px] text-neutral-500 font-sans">{rev.time}</span>
                      </div>
                    </div>

                    {/* Star counter */}
                    <div className="flex items-center gap-0.5 text-brand-primary">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star 
                          key={idx} 
                          className={`w-3 h-3 ${idx < Math.floor(rev.rating) ? 'fill-brand-primary' : 'text-neutral-600'}`} 
                        />
                      ))}
                    </div>
                  </div>

                  {/* Attachment card image if present */}
                  {rev.image && (
                    <div className="relative rounded-xl overflow-hidden max-h-[148px] border border-white/5">
                      <img 
                        src={rev.image} 
                        alt="User submitted dish" 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover rounded-xl"
                      />
                    </div>
                  )}

                  {/* Feedback desc */}
                  <p className="text-xs md:text-sm text-neutral-300 font-sans leading-relaxed text-left italic">
                    "{rev.text}"
                  </p>
                </div>

                <div className="flex justify-between items-center pt-3 border-t border-white/5 text-xs">
                  {/* Category chips tags */}
                  <div className="flex flex-wrap gap-1">
                    {rev.tags?.map((tag, idx) => (
                      <span 
                        key={idx} 
                        className="text-[9px] font-headline font-semibold text-brand-primary uppercase tracking-wider bg-brand-primary/10 border border-brand-primary/20 px-2 py-0.5 rounded-md"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* interactive like toggle */}
                  <button
                    onClick={() => handleToggleLike(rev.id)}
                    className={`flex items-center gap-1.5 font-bold cursor-pointer transition-colors ${
                      likedReviews[rev.id] ? 'text-brand-primary' : 'text-neutral-500 hover:text-white'
                    }`}
                  >
                    <ThumbsUp className={`w-3.5 h-3.5 ${likedReviews[rev.id] ? 'fill-brand-primary' : ''}`} /> 
                    <span>{likedReviews[rev.id] ? 'Tribe Loved!' : 'Helpful'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column "Add review" form */}
        <div className="lg:col-span-4 bg-surface-container-low border border-white/5 rounded-2xl p-6 shadow-xl space-y-5">
          <div className="space-y-1">
            <h3 className="font-headline font-bold text-sm text-white uppercase tracking-wider flex items-center gap-1.5">
              <MessageSquare className="w-4 h-4 text-brand-primary" /> SIGN GUESTBOOK
            </h3>
            <p className="text-neutral-400 text-xs font-sans">
              Share your charcoal experiences underneath the oak smoke. Fresh reviews update instantly!
            </p>
          </div>

          <form onSubmit={handleSubmitReview} className="space-y-4 font-sans text-xs">
            
            {/* Input Name */}
            <div className="space-y-1">
              <label className="text-xs text-neutral-400 font-bold block" htmlFor="review-name">First &amp; Last Name</label>
              <input
                id="review-name"
                type="text"
                placeholder="e.g. Arthur Pendragon"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-surface-container-lowest border border-white/10 rounded-xl px-3 py-2 text-white text-xs outline-none focus:border-brand-primary transition-colors"
                required
              />
            </div>

            {/* Selecting stars clicker */}
            <div className="space-y-1">
              <label className="text-xs text-neutral-400 font-bold block">Rate Charcoal Smookiness</label>
              <div className="flex gap-1.5 text-brand-primary">
                {Array.from({ length: 5 }).map((_, idx) => {
                  const currentStar = idx + 1;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setRating(currentStar)}
                      className="p-1 hover:scale-110 active:scale-95 transition-transform cursor-pointer bg-transparent border-none outline-none"
                      title={`${currentStar} Star rating`}
                    >
                      <Star 
                        className={`w-6 h-6 ${currentStar <= rating ? 'fill-brand-primary' : 'text-neutral-600'}`} 
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Select review tag preset */}
            <div className="space-y-1.5">
              <label className="text-xs text-neutral-400 font-bold block">Describe the Major Vibe</label>
              <div className="flex flex-wrap gap-1.5">
                {presetTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setSelectedTag(tag)}
                    className={`px-2.5 py-1.5 rounded-lg border text-[10px] font-headline font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                      selectedTag === tag 
                        ? 'bg-brand-primary/10 border-brand-primary text-brand-primary' 
                        : 'bg-surface-container-lowest border-white/5 text-neutral-500'
                    }`}
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Message field */}
            <div className="space-y-1">
              <label className="text-xs text-neutral-400 font-bold block" htmlFor="review-comment">Honest Review Comments</label>
              <textarea
                id="review-comment"
                rows={4}
                placeholder="How was the juicy ratio of meat smashed on brioche? Be honest!"
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full bg-surface-container-lowest border border-white/10 rounded-xl px-3 py-2 text-white text-xs outline-none focus:border-brand-primary transition-colors leading-relaxed"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-brand-primary text-brand-dark font-headline font-extrabold text-[11px] uppercase tracking-wider hover:bg-amber-400 active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
            >
              SUBMIT ON THE TESTIMONIALS BOARD <Smile className="w-4 h-4 fill-brand-dark shrink-0" />
            </button>

          </form>
        </div>

      </div>

    </div>
  );
};
