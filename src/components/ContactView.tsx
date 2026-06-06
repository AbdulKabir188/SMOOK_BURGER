/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, HelpCircle, CheckCircle2, Navigation } from 'lucide-react';

export const ContactView: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [replyEmail, setReplyEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('General Inquiry');
  const [comments, setComments] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);

  const handleSubmitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !replyEmail.trim() || !comments.trim()) return;

    setFormSuccess(true);
    setFullName('');
    setReplyEmail('');
    setComments('');
    setTimeout(() => setFormSuccess(false), 5500);
  };

  return (
    <div className="relative pt-24 pb-24 md:pb-12 max-w-7xl mx-auto px-6 text-left" id="contact-view-container">
      
      {/* Page Title */}
      <div className="space-y-4 mb-10">
        <div className="flex items-center gap-2 text-xs font-headline font-bold uppercase tracking-widest text-brand-primary">
          <HelpCircle className="w-4 h-4 text-brand-orange shrink-0 animate-bounce" /> Contact &amp; Support
        </div>
        <h1 className="font-headline text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          CONNECT WITH <span className="text-brand-orange">THE PIT CREW</span>
        </h1>
        <p className="text-on-surface-variant font-sans text-sm md:text-base max-w-2xl leading-relaxed">
          Planning an outdoor backyard party, a corporate team barbeque catering, or looking for franchise opportunities inside Pakistan? Speak to us!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column information points and mini operating stats */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Quick contact details card */}
          <div className="bg-surface-container-low border border-white/5 rounded-2xl p-6 shadow-xl space-y-4 text-left font-sans">
            <h3 className="font-headline font-extrabold text-sm uppercase text-white tracking-wider pb-2 border-b border-white/5">
              Contact Coordinates
            </h3>

            <div className="space-y-4">
              <div className="flex gap-3 items-start">
                <div className="p-2 bg-brand-primary/10 text-brand-primary border border-brand-primary/20 rounded-xl shrink-0 mt-0.5">
                  <Phone className="w-4 h-4 animate-pulse" />
                </div>
                <div>
                  <h4 className="text-xs text-neutral-500 font-bold block">Hotline Number</h4>
                  <a href="tel:+923001234567" className="text-white hover:text-brand-primary text-sm font-semibold transition-colors mt-1 inline-block">
                    +92 300 123 4567
                  </a>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="p-2 bg-emerald-950/20 text-[#25d366] border border-emerald-500/20 rounded-xl shrink-0 mt-0.5">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs text-neutral-500 font-bold block">Support Email Box</h4>
                  <a href="mailto:heytribe@smookburger.com" className="text-white hover:text-[#25d366] text-sm font-semibold transition-colors mt-1 inline-block">
                    heytribe@smookburger.com
                  </a>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="p-2 bg-brand-orange/15 text-brand-orange border border-brand-orange/30 rounded-xl shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs text-neutral-500 font-bold block">Grillhouse Location</h4>
                  <p className="text-white text-sm font-medium leading-relaxed mt-1">
                    Block G, Phase 5 DHA, Lahore, Pakistan
                  </p>
                  <button
                    onClick={() => {
                      window.open('https://maps.google.com/?q=DHA+Lahore', '_blank');
                    }}
                    className="text-[10px] text-brand-primary uppercase font-headline font-bold flex items-center gap-1.5 mt-2 bg-transparent border-none cursor-pointer hover:underline"
                  >
                    <Navigation className="w-3 h-3 fill-brand-primary" /> Navigate via Google Map coordinates
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Operating hours list */}
          <div className="bg-surface-container-low border border-white/5 rounded-2xl p-6 shadow-xl space-y-3 font-sans text-xs">
            <h3 className="font-headline font-extrabold text-sm uppercase text-white tracking-wider pb-2 border-b border-white/5 text-left">
              Grillhouse Slots
            </h3>
            <ul className="space-y-2 text-neutral-300 font-medium text-left">
              <li className="flex justify-between pb-1 border-b border-white/5">
                <span>Weekdays (Mon-Thu)</span>
                <span className="text-white">11:00 AM - 11:00 PM</span>
              </li>
              <li className="flex justify-between pb-1 border-b border-white/5 text-brand-primary">
                <span>Weekends (Fri-Sat)</span>
                <span>11:00 AM - 02:00 AM</span>
              </li>
              <li className="flex justify-between">
                <span>Sundays</span>
                <span className="text-white">12:00 PM - 10:00 PM</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Right Column interact support form */}
        <div className="lg:col-span-8 bg-surface-container-low border border-white/5 rounded-2xl p-6 md:p-8 shadow-xl text-left" id="contact-form-layout-block">
          
          <h3 className="font-headline font-bold text-sm text-white uppercase tracking-wider border-b border-white/5 pb-3 mb-6">
            Submit Callback Request / General Inquiry
          </h3>

          <form onSubmit={handleSubmitInquiry} className="space-y-4 font-sans text-xs">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Input Full Name */}
              <div className="space-y-1">
                <label className="text-xs text-neutral-400 font-bold block" htmlFor="contact-name">First &amp; Last Name</label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="e.g. Richard Hendricks"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-surface-container-lowest border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-brand-primary transition-colors text-xs"
                  required
                />
              </div>

              {/* Input reply email */}
              <div className="space-y-1">
                <label className="text-xs text-neutral-400 font-bold block" htmlFor="contact-email">Reply Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="e.g. richard@piedpiper.com"
                  value={replyEmail}
                  onChange={(e) => setReplyEmail(e.target.value)}
                  className="w-full bg-surface-container-lowest border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-brand-primary transition-colors text-xs"
                  required
                />
              </div>
            </div>

            {/* Selector Inquiry category dropdown */}
            <div className="space-y-1">
              <label className="text-xs text-neutral-400 font-bold block" htmlFor="contact-category">Inquiry Subject Channel</label>
              <select
                id="contact-category"
                value={inquiryType}
                onChange={(e) => setInquiryType(e.target.value)}
                className="w-full bg-surface-container-lowest border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-brand-primary transition-colors text-xs font-sans font-medium"
              >
                <option value="General Inquiry">💬 General Inquiry / Menu Advice</option>
                <option value="Catering Planners">🍗 Barbeque Catering / Party Planners</option>
                <option value="Franchise Pakistan">🚀 Franchise Opportunities inside Pakistan</option>
                <option value="Chef Feedback">👩‍🍳 Direct Chef Feedback / Critiques</option>
              </select>
            </div>

            {/* Message payload */}
            <div className="space-y-1">
              <label className="text-xs text-neutral-400 font-bold block" htmlFor="contact-message">What is on your mind?</label>
              <textarea
                id="contact-message"
                rows={4}
                placeholder="Give us details: headcounts for catering events, callback slots, or franchise location pitches..."
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                className="w-full bg-surface-container-lowest border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-brand-primary transition-colors leading-relaxed text-xs"
                required
              />
            </div>

            {/* Submit Success Box toggle */}
            {formSuccess && (
              <div className="p-4 bg-emerald-950/20 border border-emerald-500/20 rounded-xl text-emerald-400 flex items-start gap-2 animate-fade-in font-sans">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <div>
                  <h4 className="text-xs font-bold leading-none uppercase">Inquiry Received By Pitmasters!</h4>
                  <p className="text-[11px] mt-1 pr-4 leading-normal font-medium text-neutral-300">
                    We've registered your callback inquiry under subject channel '{inquiryType}'. One of our crew members will reach you at {replyEmail} within 24 working hours!
                  </p>
                </div>
              </div>
            )}

            <button
              type="submit"
              className="px-6 py-3.5 rounded-xl bg-brand-primary text-brand-dark font-headline font-extrabold text-xs uppercase tracking-widest hover:bg-amber-400 active:scale-95 transition-all flex items-center gap-2 cursor-pointer shadow-md"
            >
              DISPATCH INQUIRY BOX <Send className="w-4 h-4 fill-brand-dark shrink-0" />
            </button>

          </form>
        </div>

      </div>

    </div>
  );
};
