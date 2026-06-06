/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Menu, ShoppingBag } from 'lucide-react';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string) => void;
  cartCount: number;
  onOpenSidebar: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  cartCount,
  onOpenSidebar,
}) => {
  return (
    <header className="fixed top-0 w-full z-50 glass-nav shadow-lg transition-all duration-300">
      <div className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
        {/* Brand Logo & Menu button */}
        <div className="flex items-center gap-4">
          <button
            onClick={onOpenSidebar}
            className="text-brand-primary p-1 hover:bg-white/10 rounded-lg cursor-pointer transition-colors active:scale-95 duration-200"
            aria-label="Toggle Navigation Sidebar"
          >
            <Menu className="w-6 h-6" />
          </button>
          
          <div 
            onClick={() => onNavigate('home')} 
            className="flex items-center gap-2 cursor-pointer group"
          >
            <span className="font-headline text-2xl font-extrabold tracking-tight text-brand-primary group-hover:text-amber-400 transition-colors">
              Smook Burger
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8 items-center">
          <button
            onClick={() => onNavigate('home')}
            className={`font-semibold text-sm tracking-wider uppercase transition-colors duration-300 relative py-1 ${
              currentView === 'home'
                ? 'text-brand-primary border-b-2 border-brand-primary'
                : 'text-on-surface-variant hover:text-white'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => onNavigate('menu')}
            className={`font-semibold text-sm tracking-wider uppercase transition-colors duration-300 relative py-1 ${
              currentView === 'menu'
                ? 'text-brand-primary border-b-2 border-brand-primary'
                : 'text-on-surface-variant hover:text-white'
            }`}
          >
            Menu
          </button>
          <button
            onClick={() => onNavigate('story')}
            className={`font-semibold text-sm tracking-wider uppercase transition-colors duration-300 relative py-1 ${
              currentView === 'story'
                ? 'text-brand-primary border-b-2 border-brand-primary'
                : 'text-on-surface-variant hover:text-white'
            }`}
          >
            Our Story
          </button>
          <button
            onClick={() => onNavigate('tribe')}
            className={`font-semibold text-sm tracking-wider uppercase transition-colors duration-300 relative py-1 ${
              currentView === 'tribe'
                ? 'text-brand-primary border-b-2 border-brand-primary'
                : 'text-on-surface-variant hover:text-white'
            }`}
          >
            Tribe Talk
          </button>
          <button
            onClick={() => onNavigate('contact')}
            className={`font-semibold text-sm tracking-wider uppercase transition-colors duration-300 relative py-1 ${
              currentView === 'contact'
                ? 'text-brand-primary border-b-2 border-brand-primary'
                : 'text-on-surface-variant hover:text-white'
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Cart Trigger */}
        <button
          onClick={() => onNavigate('cart')}
          className={`relative p-2 rounded-full transition-all duration-300 ${
            currentView === 'cart'
              ? 'text-brand-primary bg-brand-primary/15'
              : 'text-brand-primary hover:bg-white/5'
          }`}
          aria-label="View Cart"
        >
          <ShoppingBag className="w-6 h-6 transition-transform hover:scale-105 active:scale-90" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-brand-orange text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold tracking-tighter shadow-md border border-brand-dark animate-pulse">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};
