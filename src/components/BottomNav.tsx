/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Home, Utensils, ShoppingBag, Radio, HelpCircle } from 'lucide-react';

interface BottomNavProps {
  currentView: string;
  onNavigate: (view: string) => void;
  cartCount: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  currentView,
  onNavigate,
  cartCount,
}) => {
  return (
    <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 md:hidden z-40 bg-surface-container-low/90 backdrop-blur-xl border border-white/10 rounded-full px-6 py-3 flex gap-6 shadow-2xl ambient-glow-primary transition-all duration-300">
      
      {/* Home tab */}
      <button
        onClick={() => onNavigate('home')}
        className={`flex flex-col items-center gap-1 relative ${
          currentView === 'home' ? 'text-brand-primary scale-110' : 'text-neutral-500'
        } transition-all duration-300`}
        aria-label="Home"
      >
        <Home className="w-5 h-5" />
        <span className="text-[10px] font-bold">Home</span>
      </button>

      {/* Menu tab */}
      <button
        onClick={() => onNavigate('menu')}
        className={`flex flex-col items-center gap-1 relative ${
          currentView === 'menu' ? 'text-brand-primary scale-110' : 'text-neutral-500'
        } transition-all duration-300`}
        aria-label="Menu"
      >
        <Utensils className="w-5 h-5" />
        <span className="text-[10px] font-bold">Menu</span>
      </button>

      {/* Cart tab */}
      <button
        onClick={() => onNavigate('cart')}
        className={`flex flex-col items-center gap-1 relative ${
          currentView === 'cart' ? 'text-brand-primary scale-110' : 'text-neutral-500'
        } transition-all duration-300`}
        aria-label="Cart"
      >
        <div className="relative">
          <ShoppingBag className="w-5 h-5" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-brand-orange text-white text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-black border border-brand-dark">
              {cartCount}
            </span>
          )}
        </div>
        <span className="text-[10px] font-bold">Cart</span>
      </button>

      {/* Tribe tab */}
      <button
        onClick={() => onNavigate('tribe')}
        className={`flex flex-col items-center gap-1 relative ${
          currentView === 'tribe' ? 'text-brand-primary scale-110' : 'text-neutral-500'
        } transition-all duration-300`}
        aria-label="Tribe"
      >
        <Radio className="w-5 h-5 animate-pulse" />
        <span className="text-[10px] font-bold">Tribe</span>
      </button>

      {/* Contact tab */}
      <button
        onClick={() => onNavigate('contact')}
        className={`flex flex-col items-center gap-1 relative ${
          currentView === 'contact' ? 'text-brand-primary scale-110' : 'text-neutral-500'
        } transition-all duration-300`}
        aria-label="Contact"
      >
        <HelpCircle className="w-5 h-5" />
        <span className="text-[10px] font-bold">Inquire</span>
      </button>

    </nav>
  );
};
