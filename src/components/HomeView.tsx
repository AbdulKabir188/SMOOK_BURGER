/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, Star, Flame, Trophy, Heart, Send, CheckCircle2 } from 'lucide-react';
import { MenuItem } from '../types';
import { INITIAL_MENU_ITEMS } from '../data';

interface HomeViewProps {
  onNavigate: (view: string) => void;
  onAddToCart: (item: MenuItem) => void;
}

interface ChatMessage {
  sender: 'user' | 'grillmaster';
  text: string;
  time: string;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate, onAddToCart }) => {
  const [copiedCoupon, setCopiedCoupon] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: 'grillmaster',
      text: "Yo! Smook tribe member! I am Chef Smook, the guardian of the hickory flame. Looking for menu suggestions or ready to order? Shoot your questions!",
      time: 'Just now'
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  // Filter 3 bestseller items for curated home view row
  const bestSellers = INITIAL_MENU_ITEMS.filter(
    item => item.id === 'smook-signature' || item.id === 'volcano-burger' || item.id === 'og-classic'
  );

  const handleCopyCoupon = () => {
    navigator.clipboard.writeText('TUESDAY15');
    setCopiedCoupon(true);
    setTimeout(() => setCopiedCoupon(false), 3000);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    const userText = chatMessage;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setMessages(prev => [...prev, { sender: 'user', text: userText, time: now }]);
    setChatMessage('');
    setIsTyping(true);

    try {
      const response = await fetch('/api/support-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userText }),
      });

      if (response.ok) {
        const data = await response.json();
        setMessages(prev => [...prev, { sender: 'grillmaster', text: data.reply, time: now }]);
      } else {
        throw new Error('API failed');
      }
    } catch (error) {
      // Hilarious fallback replies of Chef Smook in case API is configured or server is starting up
      const fallbacks = [
        "Smook Grillmaster says: Keep the charcoal blazing! Our signature blend of beef smash patties with oak-smoked cheddar is guaranteed to satisfy that late night belly growl! 🔥 Try ordering the Smook Signature right away!",
        "Double smashed, single-turned, woodsmoke-grilled! That's the Smook way. Looking for advice? The Volcano Burger is extremely hot and fiery!",
        "Flame on! If you want a sweet treat, add 'Lava Passion Lemonade' to your shopping bag! Let the heat fuse with frosted passion!"
      ];
      const randomFallback = fallbacks[Math.floor(Math.random() * fallbacks.length)];
      setTimeout(() => {
        setMessages(prev => [...prev, { sender: 'grillmaster', text: randomFallback, time: now }]);
      }, 1200);
    } finally {
      setTimeout(() => setIsTyping(false), 1200);
    }
  };

  return (
    <div className="relative pb-24 md:pb-12" id="home-view-container">
      
      {/* 1. Immersive Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-24 px-6 overflow-hidden">
        {/* Ambient Dark Charcoal Grid with subtle overlay gradients */}
        <div className="absolute inset-0 bg-[#070707]">
          <div 
            className="absolute inset-0 opacity-[0.22] mix-blend-color-dodge bg-cover bg-center"
            style={{ 
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBub9gNriUrzpfCVxuMxRNod47rcW5gmZ7D1N4ognpRCZD47dkHXHv1ZQMjkvv_NReSk7lCe0BF5B2z_YRMZzx-BvY_5QiRBzojkhqpEtQfuxne13XEOD6yF4EYOWpyYjg4yZfzKQLTCZbNtQD9F7l74k7CFJNnsh_9nA27CBp5eG1RPLfwI6wzQ-QWAfIIyPx92ITRp1NF8coyR1hwY3yoRUNyujpshREPKLzlPN-YCJRGrmDrSZ3a3cYxbUHu78JXWfZOnIosY9o')` 
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-[#0a0a0a]/90 to-transparent" />
          <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-brand-orange/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="bottom-1/3 right-1/4 w-[400px] h-[400px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />
        </div>

        <div className="relative max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10 py-12">
          {/* Hero left texts */}
          <div className="lg:col-span-7 space-y-6 text-left" id="hero-taglines">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-xs font-headline font-bold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 animate-spin" /> Wood-Smoked Culinary Rebellion
            </div>

            <h1 className="font-headline text-5xl md:text-7xl font-extrabold text-white leading-[1.1] tracking-tight">
              OAK-SMOKED <span className="text-brand-orange">BITES</span><br />
              CRAFTED WITH PASSION.
            </h1>

            <p className="text-on-surface-variant text-base md:text-lg max-w-xl font-sans leading-relaxed">
              We smash fresh pasture-raised beef, infuse raw oak smoke, and wrap it in fluffy fresh brioche buns. No shortcuts, no fake flavors — just honest fire.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={() => onNavigate('menu')}
                className="px-8 py-4 rounded-xl bg-brand-primary text-brand-dark font-headline font-bold text-sm uppercase tracking-wide cursor-pointer hover:bg-amber-400 active:scale-95 transition-all shadow-lg shadow-brand-primary/10 flex items-center justify-center gap-2"
              >
                Explore Smoky Menu <Flame className="w-4 h-4 fill-brand-dark" />
              </button>
              <button
                onClick={() => onNavigate('tribe')}
                className="px-8 py-4 rounded-xl border border-white/20 bg-white/5 text-white font-headline font-semibold text-sm uppercase tracking-wide cursor-pointer hover:bg-white/10 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                Join The Tribe Talk <Star className="w-4 h-4 text-brand-primary fill-brand-primary" />
              </button>
            </div>

            {/* Simulated Live Statistics */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/5 max-w-lg">
              <div>
                <h3 className="text-2xl font-headline font-extrabold text-white">14K+</h3>
                <p className="text-xs text-neutral-400 font-sans mt-1">Happy Foodies Served</p>
              </div>
              <div>
                <h3 className="text-2xl font-headline font-extrabold text-brand-primary">4.8★</h3>
                <p className="text-xs text-neutral-400 font-sans mt-1">Tribe Guest Rating</p>
              </div>
              <div>
                <h3 className="text-2xl font-headline font-extrabold text-brand-orange">Since '18</h3>
                <p className="text-xs text-neutral-400 font-sans mt-1">Smoky Backyard Roots</p>
              </div>
            </div>
          </div>

          {/* Hero Right Visual Deck */}
          <div className="lg:col-span-5 relative flex justify-center items-center" id="hero-visual-card">
            <div className="relative group w-full max-w-[400px]">
              {/* Outer Glow frame */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-brand-orange to-amber-500 rounded-3xl blur opacity-30 group-hover:opacity-50 transition-opacity duration-500" />
              
              {/* Inner container */}
              <div className="relative bg-surface-container-low border border-white/10 p-6 rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBASWaoz0VpBOpn_h9qiSXu9ZU3KREEyvc5G22IYaYvU4RDBi1OF6nMf0T00ifWvOLfMiEFGRdRC1p4TwT29AcZIxwKq78uRKy3SjWfN0iB73kyNAbxteG-kUivx9U9ogJUZ_vjj-lswFD_mKcLVZwBh9a1G8V7wIyrC96TF8JQ_9w635dnbcnXjeXJ1oN1UI_i7vzZD2HL3hykzrMgREHenftUjchSTGI7sPLIQCfsPyA592VGzbWJJg1qnOXU0SzWiTdYJWOtRs0" 
                  alt="The Smook Signature Burger" 
                  referrerPolicy="no-referrer"
                  className="rounded-2xl w-full h-[260px] object-cover object-center transform hover:scale-105 transition-transform duration-500"
                />
                <div className="mt-4 flex justify-between items-start">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-brand-primary">Bestseller Deal</span>
                    <h4 className="text-lg font-headline font-bold text-white mt-0.5">The Smook Signature</h4>
                  </div>
                  <span className="text-lg font-headline font-extrabold text-brand-primary">$14.50</span>
                </div>
                <div className="mt-3 text-xs text-neutral-400 font-sans leading-relaxed flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0" /> Double beef block, oakwood hickory smoked bacon &amp; provolone cheese wrapper.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Tuesday's Claim Flash Offer */}
      <section className="px-6 py-6" id="tuesdays-deal-banner">
        <div className="max-w-6xl mx-auto rounded-2xl bg-gradient-to-r from-brand-orange/20 to-amber-500/10 border border-brand-orange/30 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          {/* background flame decorative elements */}
          <div className="absolute -right-12 -bottom-12 w-32 h-32 bg-brand-orange/25 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex items-center gap-4 text-left">
            <div className="p-3.5 bg-brand-orange/20 border border-brand-orange/40 rounded-xl text-brand-primary shrink-0 animate-bounce">
              <Flame className="w-6 h-6 fill-brand-primary" />
            </div>
            <div>
              <h2 className="font-headline text-xl font-extrabold text-white flex items-center gap-2">
                TUESDAY'S CLAIM <span className="text-xs bg-brand-orange/15 text-brand-primary border border-brand-primary/20 px-2.5 py-0.5 rounded-full">Weekly Deal</span>
              </h2>
              <p className="text-neutral-300 font-sans text-sm mt-1 leading-relaxed">
                Bring this live app screen on Tuesdays to get <strong className="text-brand-primary text-base">15% OFF</strong> your entire dine-in meal! 🔥
              </p>
            </div>
          </div>

          <button
            onClick={handleCopyCoupon}
            className="px-6 py-3.5 rounded-xl bg-surface-container-high border border-white/10 hover:border-brand-primary font-headline text-xs font-bold uppercase tracking-wider text-white transition-all duration-300 active:scale-95 shrink-0 cursor-pointer"
          >
            {copiedCoupon ? 'Code Copied! ✅' : 'Claim Coupon Code: TUESDAY15'}
          </button>
        </div>
      </section>

      {/* 3. The Smook Way Pillars / Philosophy */}
      <section className="px-6 py-12 max-w-7xl mx-auto text-center" id="smook-way-pillars">
        <div className="space-y-2 mb-10">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-primary">Our Code of Cooking</span>
          <h2 className="font-headline text-3xl font-extrabold text-white">THE SMOOK WAY</h2>
          <div className="h-1 w-12 bg-brand-orange mx-auto rounded-full mt-2" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-surface-container-low border border-white/5 hover:border-brand-primary/20 transition-colors duration-300">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center mx-auto text-brand-primary mb-4">
              <Trophy className="w-6 h-6" />
            </div>
            <h4 className="font-headline text-lg font-bold text-white mb-2">100% Pasture Beef</h4>
            <p className="text-neutral-400 text-sm font-sans leading-relaxed">
              Always pasture-raised, grass-fed hormone-free heritage beef. Never frozen, hand-pressed into gourmet custom smash proportions daily.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-surface-container-low border border-white/5 hover:border-brand-primary/20 transition-colors duration-300">
            <div className="w-12 h-12 rounded-xl bg-brand-orange/10 flex items-center justify-center mx-auto text-brand-orange mb-4">
              <Flame className="w-6 h-6 fill-brand-orange" />
            </div>
            <h4 className="font-headline text-lg font-bold text-white mb-2">Charcoal Smoked Flame</h4>
            <p className="text-neutral-400 text-sm font-sans leading-relaxed">
              Oakwood fireplace and high-heat barbecue grates fuse that historic country hickory notes deep into every succulent bite.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-surface-container-low border border-white/5 hover:border-brand-primary/20 transition-colors duration-300">
            <div className="w-12 h-12 rounded-xl bg-amber-400/10 flex items-center justify-center mx-auto text-amber-400 mb-4">
              <Heart className="w-6 h-6 fill-amber-400" />
            </div>
            <h4 className="font-headline text-lg font-bold text-white mb-2">Sunrise Brioche Buns</h4>
            <p className="text-neutral-400 text-sm font-sans leading-relaxed">
              Baked at dawn, glazed with fresh creamy butter and toasted to pillowy perfection before meeting our legendary house secret sauces.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Curated Bestselling Cards Carousel */}
      <section className="px-6 py-6 max-w-7xl mx-auto" id="bestseller-carousel">
        <div className="flex justify-between items-end mb-8">
          <div className="text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">Tribe Favorites</span>
            <h2 className="font-headline text-2xl md:text-3xl font-extrabold text-white mt-1">BESTSELLER DEALS</h2>
          </div>
          <button
            onClick={() => onNavigate('menu')}
            className="text-xs font-headline font-bold text-brand-primary hover:text-amber-300 uppercase tracking-wider bg-transparent border-none cursor-pointer hover:underline"
          >
            Full Menu &rarr;
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {bestSellers.map((item) => (
            <div 
              key={item.id}
              className="bg-surface-container-lowest border border-white/5 rounded-2xl overflow-hidden hover:border-brand-orange/30 group transition-all duration-300 relative"
            >
              <div className="relative">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  referrerPolicy="no-referrer"
                  className="w-full h-[200px] object-cover object-center group-hover:scale-103 transition-transform duration-500"
                />
                {item.badge && (
                  <span className="absolute top-3 left-3 bg-brand-orange text-white text-[10px] font-headline font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md shadow-md">
                    {item.badge}
                  </span>
                )}
                {item.isSpicy && (
                  <span className="absolute top-3 right-3 bg-neutral-900/85 text-brand-primary font-headline text-[9px] font-bold tracking-widest px-2 py-0.5 rounded border border-brand-primary/20 flex items-center gap-1">
                    <Flame className="w-3 h-3 fill-brand-primary shrink-0" /> SPICY
                  </span>
                )}
              </div>

              <div className="p-5 text-left space-y-3">
                <div className="flex justify-between items-start gap-2">
                  <h3 className="font-headline text-lg font-bold text-white group-hover:text-brand-primary transition-colors">
                    {item.name}
                  </h3>
                  <span className="font-headline text-md font-extrabold text-brand-primary">${item.price.toFixed(2)}</span>
                </div>
                <p className="text-neutral-400 text-xs font-sans leading-relaxed line-clamp-2">
                  {item.description}
                </p>
                <button
                  onClick={() => onAddToCart(item)}
                  className="w-full py-2.5 rounded-lg bg-surface-container-high hover:bg-brand-primary hover:text-brand-dark text-white font-headline text-xs font-semibold uppercase tracking-wider transition-all duration-300 active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  Add To Bag [ + ]
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Floating BBQ WhatsApp Chat Widget */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3" id="whatsapp-bot-element">
        {chatOpen && (
          <div className="w-[316px] h-[380px] rounded-2xl bg-surface-container-low border border-white/10 shadow-2xl flex flex-col overflow-hidden animate-fade-in text-left">
            {/* Widget header */}
            <div className="bg-[#128c7e] p-4 flex justify-between items-center text-white">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-brand-dark/20 border border-white/10">
                    <img 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6dPFsRySsvPhcqlsCzfaNQb0aLq7v88YHIFa5wa6k2t6S27bVpgXdTl6oAaFQcWnAtctWOkpbmuiTSxvf_8cfNu3luY6KoV-nE9L0Ya4pimntis2LEH5VSS7DSZVoTSd4K-g_osYrAKmAPOQpdd_CoiV8vezYsoi_0Mpno3DUBY1aPqi8SYIplZxjU464Mnc55Ms4OSby1GzX8RebnwfRlsQY5IqiWCcVk9pvNSqfa5gXi5ERADoG07ehMJjJ1ubP5Cwy6DwIeY4" 
                      alt="Chef Smook Avatar" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border border-[#128c7e]" />
                </div>
                <div>
                  <h4 className="font-headline text-xs font-extrabold tracking-wide uppercase text-white">Grillmaster Smook</h4>
                  <p className="text-[10px] text-green-100 font-sans font-medium">Blazing hot &amp; online</p>
                </div>
              </div>

              <button 
                onClick={() => setChatOpen(false)}
                className="text-white hover:text-red-400 font-bold text-sm bg-transparent cursor-pointer border-none"
              >
                ✕
              </button>
            </div>

            {/* Widget conversation logs */}
            <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-[#0d0f0e] custom-scrollbar">
              {messages.map((m, idx) => (
                <div 
                  key={idx} 
                  className={`flex flex-col max-w-[85%] ${
                    m.sender === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'
                  }`}
                >
                  <div className={`p-2.5 rounded-xl text-xs leading-relaxed font-sans ${
                    m.sender === 'user' 
                      ? 'bg-brand-primary text-brand-dark rounded-tr-none font-medium' 
                      : 'bg-surface-container-high text-neutral-200 rounded-tl-none border border-neutral-800'
                  }`}>
                    {m.text}
                  </div>
                  <span className="text-[9px] text-neutral-500 font-mono mt-0.5">{m.time}</span>
                </div>
              ))}
              {isTyping && (
                <div className="text-[10px] text-brand-primary font-headline animate-pulse flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 fill-brand-primary shrink-0 animate-bounce" /> Smook is stoking the wood-fire...
                </div>
              )}
            </div>

            {/* Widget submit footer */}
            <form onSubmit={handleSendMessage} className="p-2.5 border-t border-white/5 bg-[#0a0a0a] flex gap-2">
              <input
                type="text"
                placeholder="Ask Smook master anything..."
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                className="flex-1 bg-surface-container-lowest border border-white/10 rounded-lg py-2 px-3 text-xs text-white focus:outline-none focus:border-brand-primary outline-none"
              />
              <button 
                type="submit"
                className="bg-[#128c7e] hover:bg-[#25d366] text-white p-2 rounded-lg cursor-pointer transition-colors active:scale-95 shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        {/* The Action green WhatsApp trigger circle */}
        <button
          onClick={() => setChatOpen(!chatOpen)}
          className="w-14 h-14 rounded-full bg-[#25d366] hover:bg-[#128c7e] text-white shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer border border-white/10"
          aria-label="Toggle Grillmaster WhatsApp Support"
        >
          <svg className="w-7 h-7 fill-white" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.503-5.714-1.458L0 24zm6.59-4.846c1.6.95 3.1 1.448 4.717 1.449 5.508 0 9.99-4.479 9.993-9.978.002-2.664-1.03-5.166-2.905-7.044C16.578 1.696 14.083.666 11.42.665c-5.513 0-10.002 4.479-10.005 9.98-.001 1.995.523 3.945 1.517 5.653L1.931 22l6.19-1.624c1.11.082 1.617.222 2.115.35c.197-.107-.944-.644-3.589-2.222z" />
          </svg>
        </button>
      </div>

    </div>
  );
};
