/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { ShoppingBag, ChevronRight, Trash2, Tag, Percent, Sparkles, Plus, Flame } from 'lucide-react';
import { CartItem, MenuItem } from '../types';
import { SIDES_ADD_ONS } from '../data';

interface CartViewProps {
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, q: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  onNavigate: (view: string) => void;
  onAddToCart: (item: MenuItem) => void;
  onSetAppliedDiscount: (percentage: number, code: string) => void;
  appliedDiscountPercentage: number;
  appliedDiscountCode: string;
}

export const CartView: React.FC<CartViewProps> = ({
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onNavigate,
  onAddToCart,
  onSetAppliedDiscount,
  appliedDiscountPercentage,
  appliedDiscountCode,
}) => {
  const [promoCodeInput, setPromoCodeInput] = useState('');
  const [promoError, setPromoError] = useState<string | null>(null);
  const [promoSuccess, setPromoSuccess] = useState<string | null>(null);

  const subtotal = useMemo(() => {
    return cartItems.reduce((acc, c) => acc + c.item.price * c.quantity, 0);
  }, [cartItems]);

  const deliveryFee = subtotal > 35 ? 0 : 4.99;
  const discountAmount = subtotal * (appliedDiscountPercentage / 100);
  const tax = (subtotal - discountAmount) * 0.08; // 8% sales tax
  const total = subtotal - discountAmount + deliveryFee + tax;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError(null);
    setPromoSuccess(null);

    const code = promoCodeInput.trim().toUpperCase();
    if (code === 'TUESDAY15') {
      onSetAppliedDiscount(15, 'TUESDAY15');
      setPromoSuccess('15% Weekly discount applied to your grill bucket! 🔥');
      setPromoCodeInput('');
    } else if (code === 'SMOOK10') {
      onSetAppliedDiscount(10, 'SMOOK10');
      setPromoSuccess('10% VIP inner tribe discount applied successfully! 🥞');
      setPromoCodeInput('');
    } else {
      setPromoError('Invalid promo code. Stoking the fire... Try SMOOK10 or TUESDAY15');
    }
  };

  // Filter add-on sides that are NOT currently in the basket
  const filterProposedAddOns = useMemo(() => {
    return SIDES_ADD_ONS.filter(side => {
      return !cartItems.some(cart => cart.item.id === side.id);
    });
  }, [cartItems]);

  return (
    <div className="relative pt-24 pb-24 md:pb-12 max-w-7xl mx-auto px-6 text-left" id="cart-view-container">
      
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2 bg-brand-primary/10 border border-brand-primary/20 text-brand-primary rounded-xl">
          <ShoppingBag className="w-6 h-6" />
        </div>
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">Order Basket</span>
          <h1 className="font-headline text-3xl font-extrabold text-white">YOUR GRILL BAG</h1>
        </div>
      </div>

      {cartItems.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Cart items lists */}
          <div className="lg:col-span-8 space-y-4">
            <div className="bg-surface-container-low border border-white/5 rounded-2xl overflow-hidden divide-y divide-white/5 shadow-xl">
              {cartItems.map((cartItem) => (
                <div 
                  key={cartItem.id} 
                  className="p-4 md:p-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between"
                >
                  <div className="flex gap-4 items-center">
                    <img 
                      src={cartItem.item.image} 
                      alt={cartItem.item.name} 
                      referrerPolicy="no-referrer"
                      className="w-20 h-20 rounded-xl object-cover shrink-0 border border-white/5"
                    />
                    <div>
                      <h3 className="font-headline font-bold text-base text-white">{cartItem.item.name}</h3>
                      <p className="text-xs text-neutral-400 font-sans mt-0.5 line-clamp-1">{cartItem.item.description}</p>
                      <span className="text-xs text-brand-primary font-bold mt-1 inline-block">${cartItem.item.price.toFixed(2)} each</span>
                    </div>
                  </div>

                  {/* Item counter controls */}
                  <div className="flex sm:flex-col items-end gap-3 w-full sm:w-auto justify-between sm:justify-center border-t sm:border-t-0 border-white/5 pt-3 sm:pt-0">
                    <div className="flex items-center gap-1.5 bg-surface-container-lowest border border-white/10 rounded-lg p-1 select-none">
                      <button 
                        onClick={() => onUpdateQuantity(cartItem.id, cartItem.quantity - 1)}
                        className="w-7 h-7 rounded bg-white/5 hover:bg-white/10 text-white font-bold flex items-center justify-center transition-colors cursor-pointer text-sm"
                      >
                        -
                      </button>
                      <span className="w-8 text-center text-sm font-sans font-bold text-white">{cartItem.quantity}</span>
                      <button 
                        onClick={() => onUpdateQuantity(cartItem.id, cartItem.quantity + 1)}
                        className="w-7 h-7 rounded bg-white/5 hover:bg-white/10 text-white font-bold flex items-center justify-center transition-colors cursor-pointer text-sm"
                      >
                        +
                      </button>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="font-headline font-bold text-white text-base">
                        ${(cartItem.item.price * cartItem.quantity).toFixed(2)}
                      </span>
                      <button
                        onClick={() => onRemoveItem(cartItem.id)}
                        className="text-neutral-500 hover:text-red-400 transition-colors p-1"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Clear bag and back-to-menu action */}
            <div className="flex flex-wrap gap-4 justify-between items-center bg-surface-container-low border border-white/5 rounded-2xl p-4">
              <button
                onClick={() => onNavigate('menu')}
                className="text-xs font-headline font-semibold uppercase tracking-wider text-neutral-400 hover:text-brand-primary cursor-pointer transition-colors"
              >
                &larr; Return to menu
              </button>
              <button
                onClick={onClearCart}
                className="text-xs font-headline font-semibold uppercase tracking-wider text-red-500 hover:text-red-400 cursor-pointer transition-colors"
              >
                Dump entire basket
              </button>
            </div>

            {/* UPSELL: Tempting extra add-ons sides and milkshakes! */}
            {filterProposedAddOns.length > 0 && (
              <div className="space-y-3 pt-4" id="upsell-container">
                <div className="flex items-center gap-2">
                  <span className="text-xs bg-brand-orange/15 text-brand-primary border border-brand-primary/20 px-2 py-0.5 rounded uppercase font-headline font-bold">Extra Fuel</span>
                  <span className="text-xs text-neutral-400 font-sans">Add legendary sides for a complete backyard experience!</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filterProposedAddOns.map((addon) => (
                    <div 
                      key={addon.id} 
                      className="bg-[#121212]/90 border border-white/5 rounded-xl p-3 flex gap-3 items-center justify-between hover:border-brand-primary/35 transition-colors"
                    >
                      <div className="flex gap-3 items-center">
                        <img 
                          src={addon.image} 
                          alt={addon.name} 
                          referrerPolicy="no-referrer"
                          className="w-12 h-12 rounded-lg object-cover shrink-0 border border-white/5"
                        />
                        <div className="text-left">
                          <h4 className="font-headline font-bold text-xs text-white">{addon.name}</h4>
                          <span className="text-[11px] font-sans text-brand-primary font-bold">+${addon.price.toFixed(2)}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => onAddToCart(addon)}
                        className="px-3 py-1.5 rounded-lg bg-surface-container-high hover:bg-brand-primary hover:text-brand-dark text-white font-headline text-[10px] font-bold uppercase transition-colors shrink-0 flex items-center gap-1 cursor-pointer"
                      >
                        Add <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Calculations & summaries & promo inputs */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Promo Code Card */}
            <div className="bg-surface-container-low border border-white/5 rounded-2xl p-5 shadow-xl space-y-3">
              <h3 className="font-headline font-bold text-sm text-white flex items-center gap-2">
                <Tag className="w-4 h-4 text-brand-primary" /> SECRET PROMO CODE
              </h3>
              <p className="text-xs text-neutral-400 font-sans">
                Try entering <strong className="text-white">SMOOK10</strong> (10% Off) or copy the Tuesday screen code for special claims.
              </p>

              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <input
                  type="text"
                  placeholder="CODE"
                  value={promoCodeInput}
                  onChange={(e) => setPromoCodeInput(e.target.value)}
                  className="flex-1 bg-surface-container-lowest border border-white/10 rounded-xl px-3 py-2 text-xs uppercase text-white focus:outline-none focus:border-brand-primary outline-none"
                />
                <button
                  type="submit"
                  className="bg-brand-primary hover:bg-amber-400 text-brand-dark font-headline text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-xl transition-transform active:scale-95 cursor-pointer shrink-0"
                >
                  Apply
                </button>
              </form>

              {promoError && (
                <p className="text-[10px] text-red-400 font-sans text-left mt-1">{promoError}</p>
              )}
              {promoSuccess && (
                <p className="text-[10px] text-green-400 font-sans text-left mt-1 font-medium">{promoSuccess}</p>
              )}
              
              {appliedDiscountPercentage > 0 && (
                <div className="bg-emerald-950/20 border border-emerald-500/20 rounded-xl p-2.5 flex justify-between items-center">
                  <div className="flex items-center gap-2 text-emerald-400 text-xs font-medium">
                    <Percent className="w-4 h-4" /> Code {appliedDiscountCode} Active!
                  </div>
                  <span className="text-xs bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded font-bold font-headline">
                    -{appliedDiscountPercentage}% OFF
                  </span>
                </div>
              )}
            </div>

            {/* Overall Pricing calculation card */}
            <div className="bg-surface-container-low border border-white/5 rounded-2xl p-6 shadow-xl space-y-4">
              <h3 className="font-headline font-extrabold text-sm text-white uppercase tracking-wider pb-2 border-b border-white/5">
                Cart Totals
              </h3>

              <div className="space-y-2 text-xs text-neutral-300 font-medium">
                <div className="flex justify-between">
                  <span>Basket Subtotal</span>
                  <span className="text-white font-bold">${subtotal.toFixed(2)}</span>
                </div>

                {appliedDiscountPercentage > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Discount ({appliedDiscountCode})</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Delivery Surcharge</span>
                  <span className="text-white">
                    {deliveryFee === 0 ? (
                      <span className="text-green-400 font-bold uppercase text-[10px]">FREE Over $35</span>
                    ) : (
                      `$${deliveryFee.toFixed(2)}`
                    )}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Estimated Sales Tax (8%)</span>
                  <span className="text-white">${tax.toFixed(2)}</span>
                </div>
              </div>

              <div className="border-t border-white/5 pt-4 flex justify-between items-end">
                <div>
                  <span className="text-neutral-400 text-[11px] font-sans uppercase font-bold tracking-wider">Final Total</span>
                  <p className="text-xs text-neutral-500 font-sans mt-0.5">Includes delivery taxes</p>
                </div>
                <span className="font-headline text-2xl font-extrabold text-brand-primary">${total.toFixed(2)}</span>
              </div>

              {/* CTA Checkout submit */}
              <button
                onClick={() => onNavigate('checkout')}
                className="w-full py-4 rounded-xl bg-brand-primary text-brand-dark font-headline font-extrabold text-xs uppercase tracking-widest hover:bg-amber-400 active:scale-95 transition-all shadow-lg shadow-brand-primary/10 flex items-center justify-center gap-2 cursor-pointer mt-2"
              >
                PROCEED TO CHECKOUT <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>
      ) : (
        <div className="text-center py-24 bg-surface-container-low border border-white/5 rounded-2xl max-w-2xl mx-auto space-y-6" id="empty-cart-container">
          <div className="w-20 h-20 bg-brand-primary/10 text-brand-primary rounded-full flex items-center justify-center mx-auto">
            <ShoppingBag className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h3 className="font-headline text-2xl font-extrabold text-white">YOUR GRILL BAG IS EMPTY</h3>
            <p className="text-neutral-400 text-sm max-w-sm mx-auto leading-relaxed">
              Before we can fire up the chimney, you must select some oak-smoked sliders or barbecue platters!
            </p>
          </div>
          <button
            onClick={() => onNavigate('menu')}
            className="px-8 py-3.5 rounded-xl bg-brand-primary text-brand-dark font-headline font-bold text-xs uppercase tracking-wider hover:bg-amber-400 cursor-pointer transition-colors inline-block"
          >
            STOKE THE GRILL MENU NOW
          </button>
        </div>
      )}

    </div>
  );
};
