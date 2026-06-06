/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Search, Flame, Sparkles, Smile, Filter, CheckCircle2 } from 'lucide-react';
import { MenuItem } from '../types';
import { INITIAL_MENU_ITEMS } from '../data';

interface MenuViewProps {
  onAddToCart: (item: MenuItem) => void;
}

export const MenuView: React.FC<MenuViewProps> = ({ onAddToCart }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showSpicyOnly, setShowSpicyOnly] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: '🥩 All Grills' },
    { id: 'burgers', label: '🍔 Burgers' },
    { id: 'shawarma', label: '🥙 Shawarma' },
    { id: 'rolls', label: '🌯 Rolls & Wraps' },
    { id: 'bbq', label: '🍖 Pit BBQ' },
    { id: 'deals', label: '📦 Boxes & Deals' },
  ];

  // Process item search & categorizing filtering
  const filteredMenuItems = useMemo(() => {
    return INITIAL_MENU_ITEMS.filter(item => {
      const matchSearch = 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchSpicy = !showSpicyOnly || item.isSpicy || item.isHot;

      return matchSearch && matchCategory && matchSpicy;
    });
  }, [searchQuery, selectedCategory, showSpicyOnly]);

  const handleAddAction = (item: MenuItem) => {
    onAddToCart(item);
    setToastMessage(`"${item.name}" flew directly into your order bag! 🥳🍔`);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  return (
    <div className="relative pt-24 pb-24 md:pb-12 max-w-7xl mx-auto px-6 text-left" id="menu-view-container">
      
      {/* Search & Top Title Row */}
      <div className="space-y-4 mb-8">
        <div className="flex items-center gap-2 text-xs font-headline font-bold uppercase tracking-widest text-brand-primary">
          <Sparkles className="w-4 h-4 text-brand-orange shrink-0 animate-pulse" /> The Carte Menu
        </div>
        <h1 className="font-headline text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          CRAFTED BY <span className="text-brand-orange">THE PITMASTERS</span>
        </h1>
        <p className="text-on-surface-variant font-sans text-sm md:text-base max-w-2xl leading-relaxed">
          From slow-smoked Wagyu briskets to quick-fired vertical chicken shawarmas wrapped in hot toasted saj bread. Explore your smoky destiny.
        </p>
      </div>

      {/* Reactive Search and Spicy Filters Belt */}
      <div className="bg-surface-container-low border border-white/5 rounded-2xl p-4 md:p-6 mb-10 flex flex-col md:flex-row gap-4 items-center justify-between" id="search-filters-belt">
        {/* Search input bar */}
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
          <input
            type="text"
            placeholder="Search burgers, wraps, brisket boxes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-surface-container-lowest border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-brand-primary outline-none transition-colors placeholder:text-neutral-600 font-sans"
          />
        </div>

        {/* Spicy Filter toggling */}
        <div className="flex items-center gap-4 w-full md:w-auto justify-end">
          <button
            onClick={() => setShowSpicyOnly(!showSpicyOnly)}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-xs font-headline font-bold transition-all duration-300 active:scale-95 cursor-pointer ${
              showSpicyOnly 
                ? 'bg-brand-orange/30 border-brand-orange text-white' 
                : 'bg-surface-container-lowest border-white/10 text-neutral-400 hover:border-brand-primary'
            }`}
          >
            <Flame className={`w-4 h-4 ${showSpicyOnly ? 'fill-brand-orange' : ''}`} /> SPICY DISHES ONLY
          </button>
        </div>
      </div>

      {/* Category Scrollbar Tabs */}
      <div className="flex gap-3 overflow-x-auto pb-4 mb-8 scrollbar-hide select-none" id="category-tabs-belt">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-5 py-3 rounded-full text-xs font-headline font-bold uppercase tracking-wider transition-all duration-300 shrink-0 cursor-pointer ${
              selectedCategory === cat.id
                ? 'bg-brand-primary text-brand-dark shadow-lg shadow-brand-primary/10'
                : 'bg-[#151515] text-neutral-400 hover:text-white border border-white/5'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Floating Animated Feedback Toast */}
      {toastMessage && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-[#128c7e] text-white border border-white/10 px-6 py-3.5 rounded-full shadow-2xl flex items-center gap-2 animate-bounce max-w-[90vw] text-center">
          <CheckCircle2 className="w-5 h-5 text-white shrink-0" />
          <span className="font-headline text-xs font-extrabold uppercase tracking-wider">{toastMessage}</span>
        </div>
      )}

      {/* Menu items grid */}
      {filteredMenuItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="menu-items-grid-container">
          {filteredMenuItems.map((item) => (
            <div
              key={item.id}
              className="group bg-surface-container-lowest border border-white/5 rounded-2xl overflow-hidden hover:border-brand-orange/30 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-[220px] object-cover object-center group-hover:scale-104 transition-transform duration-500"
                />
                
                {/* Badge tags overlay */}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
                  {item.badge && (
                    <span className="bg-brand-orange text-white text-[10px] font-headline font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md shadow-md">
                      {item.badge}
                    </span>
                  )}
                  {item.tag && (
                    <span className="bg-surface-container-low text-brand-primary text-[9px] font-headline font-extrabold uppercase tracking-widest px-2 py-0.5 rounded border border-brand-primary/20 shadow-md">
                      {item.tag}
                    </span>
                  )}
                </div>

                <div className="absolute top-3 right-3 flex flex-col gap-1.5 items-end">
                  {item.isHot && (
                    <span className="bg-red-950/85 text-red-400 border border-red-500/30 text-[9px] font-headline font-extrabold tracking-widest px-2.5 py-1 rounded-md shadow-md flex items-center gap-1">
                      <Flame className="w-3.5 h-3.5 fill-red-400 shrink-0" /> SEVERE HEAT
                    </span>
                  )}
                  {item.isSpicy && (
                    <span className="bg-[#15110d] text-brand-orange border border-brand-orange/30 text-[9px] font-headline font-black tracking-widest px-2.5 py-1 rounded-md shadow-md flex items-center gap-1">
                      <Flame className="w-3.5 h-3.5 fill-brand-orange shrink-0 animate-pulse" /> SPICY
                    </span>
                  )}
                  {item.isChefChoice && (
                    <span className="bg-emerald-950/85 text-emerald-400 border border-emerald-500/20 text-[9px] font-headline font-semibold px-2 py-1 rounded shadow-md flex items-center gap-1">
                      <Smile className="w-3.5 h-3.5 fill-emerald-400 shrink-0" /> CHEF'S CHOICE
                    </span>
                  )}
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="font-headline text-lg font-bold text-white group-hover:text-brand-primary transition-colors">
                      {item.name}
                    </h3>
                    <span className="font-headline text-md font-extrabold text-brand-primary shrink-0">${item.price.toFixed(2)}</span>
                  </div>
                  <p className="text-neutral-400 text-xs font-sans leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <button
                  onClick={() => handleAddAction(item)}
                  className="w-full py-3 rounded-xl bg-surface-container-high hover:bg-brand-primary hover:text-brand-dark text-white font-headline text-xs font-bold uppercase tracking-wider transition-all duration-300 active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                >
                  ADD TO BASKET [ + ]
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-surface-container-low border border-white/5 rounded-2xl space-y-4" id="empty-grill-results">
          <div className="text-brand-orange text-5xl flex justify-center animate-pulse">🔥</div>
          <h3 className="font-headline text-xl font-bold text-white">THE GRILL IS INACTIVE</h3>
          <p className="text-neutral-400 text-sm font-sans max-w-sm mx-auto">
            We couldn't find any menu items pairing with your search details. Adjust your spelling or untick the 'Spicy' toggle to rekindle the flame!
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
              setShowSpicyOnly(false);
            }}
            className="px-6 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white font-headline text-xs font-semibold uppercase tracking-wider hover:bg-white/10 cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}

    </div>
  );
};
