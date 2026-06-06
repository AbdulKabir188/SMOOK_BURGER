/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Send, Globe, Share2, Instagram, Facebook, Clock } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 px-6 py-12 max-w-7xl mx-auto">
        
        {/* Column 1: Info and Socials */}
        <div className="space-y-4">
          <span 
            onClick={() => onNavigate('home')}
            className="font-headline text-2xl font-extrabold text-brand-primary cursor-pointer hover:text-amber-400 transition-colors"
          >
            Smook Burger
          </span>
          <p className="text-on-surface-variant text-sm font-sans leading-relaxed">
            Artisanal Grills &amp; Urban Bites. Crafting the ultimate fast-casual burger experience with pasture-raised beef, wood-smoked finishes, and raw passion.
          </p>
          <div className="flex gap-3">
            <button
              className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-brand-primary hover:bg-brand-primary hover:text-on-primary transition-all duration-300"
              aria-label="Website"
            >
              <Globe className="w-5 h-5" />
            </button>
            <button
              className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-brand-primary hover:bg-brand-primary hover:text-on-primary transition-all duration-300"
              aria-label="Share"
            >
              <Share2 className="w-5 h-5" />
            </button>
            <button
              className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-brand-primary hover:bg-brand-primary hover:text-on-primary transition-all duration-300"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Column 2: Navigation Links */}
        <div>
          <h4 className="font-headline text-sm font-bold uppercase tracking-wider text-white mb-4">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm text-on-surface-variant font-medium">
            <li>
              <button 
                onClick={() => onNavigate('menu')} 
                className="hover:text-brand-primary transition-colors cursor-pointer bg-transparent border-none text-left"
              >
                Our Menu
              </button>
            </li>
            <li>
              <button 
                onClick={() => onNavigate('story')} 
                className="hover:text-brand-primary transition-colors cursor-pointer bg-transparent border-none text-left"
              >
                Our Story
              </button>
            </li>
            <li>
              <button 
                onClick={() => onNavigate('tribe')} 
                className="hover:text-brand-primary transition-colors cursor-pointer bg-transparent border-none text-left"
              >
                Tribe Guestbook
              </button>
            </li>
            <li>
              <button 
                onClick={() => onNavigate('contact')} 
                className="hover:text-brand-primary transition-colors cursor-pointer bg-transparent border-none text-left"
              >
                Contact &amp; Location
              </button>
            </li>
          </ul>
        </div>

        {/* Column 3: Hours table */}
        <div>
          <h4 className="font-headline text-sm font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
            <Clock className="w-4 h-4 text-brand-primary" /> Opening Hours
          </h4>
          <ul className="text-sm text-on-surface-variant space-y-2 font-medium">
            <li className="flex justify-between border-b border-outline-variant/30 pb-1">
              <span>Mon - Thu</span>
              <span className="text-white">11:00 - 23:00</span>
            </li>
            <li className="flex justify-between border-b border-outline-variant/30 pb-1 text-brand-primary font-semibold">
              <span>Fri - Sat</span>
              <span>11:00 - 02:00</span>
            </li>
            <li className="flex justify-between pb-1">
              <span>Sunday</span>
              <span className="text-white">12:00 - 22:00</span>
            </li>
          </ul>
        </div>

        {/* Column 4: Newsletter */}
        <div>
          <h4 className="font-headline text-sm font-bold uppercase tracking-wider text-white mb-4">
            Join The Tribe
          </h4>
          <p className="text-xs text-on-surface-variant leading-relaxed mb-4">
            Subscribe to get premium secret menu drops, direct alerts, and exclusive backyard Tuesday treats.
          </p>
          <form onSubmit={handleSubscribe} className="relative flex">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="w-full bg-surface-container-low border-b-2 border-outline-variant focus:border-brand-primary focus:ring-0 outline-none p-3 text-sm text-white pr-10 transition-colors placeholder:text-neutral-600 rounded-t-lg"
              required
            />
            <button
              type="submit"
              className="absolute right-2 bottom-2 text-brand-primary hover:text-white transition-colors cursor-pointer p-1"
              aria-label="Subscribe"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
          {subscribed && (
            <p className="text-xs text-green-400 mt-2 font-medium animate-fade-in">
              Successfully joined the inner tribe! Check your inbox soon.
            </p>
          )}
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 py-6 border-t border-outline-variant/20 text-center text-on-surface-variant text-xs font-medium">
        &copy; {new Date().getFullYear()} Smook Burger. All Rights Reserved. Artisanal Grills &amp; Urban Bites.
      </div>
    </footer>
  );
};
