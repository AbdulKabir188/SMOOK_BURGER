/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Home, Utensils, Compass, MessageSquare, HelpCircle, X, Flame } from 'lucide-react';

interface NavigationSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  currentView: string;
  onNavigate: (view: string) => void;
}

export const NavigationSidebar: React.FC<NavigationSidebarProps> = ({
  isOpen,
  onClose,
  currentView,
  onNavigate,
}) => {
  if (!isOpen) return null;

  const links = [
    { id: 'home', label: 'Home Dashboard', icon: Home, desc: 'Welcome back yard statistics' },
    { id: 'menu', label: 'Smoky Menu Carte', icon: Utensils, desc: 'Wagyu sliders & craft wraps' },
    { id: 'story', label: 'Our Story Roots', icon: Compass, desc: 'Born in backyard smoker pits since 2018' },
    { id: 'tribe', label: 'Tribe talk board', icon: MessageSquare, desc: 'Honest reviews and customer guestbook' },
    { id: 'contact', label: 'Inquiries & Location', icon: HelpCircle, desc: 'Coordinates DHA Phase 5 Lahore' },
  ];

  const handleLinkSelect = (viewId: string) => {
    onNavigate(viewId);
    onClose();
  };

  return (
    <>
      {/* Dark overlay backdrop click layer */}
      <div 
        onClick={onClose} 
        className="fixed inset-0 bg-[#000000]/80 backdrop-blur-sm z-50 transition-opacity cursor-pointer flex justify-start items-stretch"
      >
        {/* Sidebar container */}
        <div 
          onClick={(e) => e.stopPropagation()} 
          className="w-[280px] md:w-[320px] bg-[#0c0c0c] border-r border-white/10 h-full p-6 flex flex-col justify-between text-left shadow-2xl relative select-none animate-slide-in"
        >
          {/* Header element */}
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <span className="font-headline text-xl font-extrabold text-brand-primary">
                Smook Burger
              </span>
              <button 
                onClick={onClose}
                className="text-neutral-500 hover:text-white p-1 rounded-lg hover:bg-white/5 cursor-pointer"
                aria-label="Close Navigation Sidebar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="h-px bg-white/5" />

            {/* Links list */}
            <nav className="space-y-4" id="sidebar-navigation-box">
              {links.map((link) => {
                const LinkIcon = link.icon;
                const isSelected = currentView === link.id;

                return (
                  <button
                    key={link.id}
                    onClick={() => handleLinkSelect(link.id)}
                    className={`w-full text-left p-3 rounded-xl border transition-all duration-200 flex items-start gap-3.5 cursor-pointer ${
                      isSelected 
                        ? 'bg-brand-primary/10 border-brand-primary text-brand-primary' 
                        : 'bg-[#121212]/30 border-transparent text-neutral-400 hover:bg-neutral-900 hover:text-white'
                    }`}
                  >
                    <div className={`p-1.5 rounded-lg ${
                      isSelected ? 'bg-brand-primary text-brand-dark' : 'bg-white/5 text-neutral-400'
                    }`}>
                      <LinkIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-headline text-xs font-bold uppercase tracking-wider leading-none">
                        {link.label}
                      </h4>
                      <p className="text-[10px] text-neutral-500 font-sans mt-1.5">{link.desc}</p>
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Footer of sidebar */}
          <div className="space-y-4">
            <div className="h-px bg-white/5" />
            <div className="bg-[#121212] rounded-xl p-3 border border-white/5 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-brand-orange/10 flex items-center justify-center text-brand-orange shrink-0">
                <Flame className="w-4 h-4 fill-brand-orange animate-pulse" />
              </div>
              <div className="leading-tight text-[10px] font-sans">
                <span className="text-white font-bold block">GRILLHOUSE ONLINE</span>
                <span className="text-neutral-500 font-medium mt-1 inline-block">DHA Lahore, Pakistan</span>
              </div>
            </div>
            <p className="text-[10px] text-neutral-600 font-medium text-center">
              &copy; {new Date().getFullYear()} Smook Burger • Backyards since 2018
            </p>
          </div>

        </div>
      </div>
    </>
  );
};
