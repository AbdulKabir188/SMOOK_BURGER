/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Truck, MapPin, Phone, CreditCard, CheckCircle2, Flame, Gift, ArrowLeft, ArrowRight, Share2, Sparkles } from 'lucide-react';
import { CartItem, ActiveOrder, OrderDetails } from '../types';

interface CheckoutViewProps {
  cartItems: CartItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  tax: number;
  total: number;
  onClearCart: () => void;
  onNavigate: (view: string) => void;
  onRegisterActiveOrder: (order: ActiveOrder) => void;
  activeOrder: ActiveOrder | null;
  onUpdateActiveOrderStatus: (status: 'received' | 'preparing' | 'on_the_way' | 'delivered') => void;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  cartItems,
  subtotal,
  deliveryFee,
  discount,
  tax,
  total,
  onClearCart,
  onNavigate,
  onRegisterActiveOrder,
  activeOrder,
  onUpdateActiveOrderStatus,
}) => {
  // Checkout Form Details
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'easypaisa' | 'jazzcash' | 'card' | 'cod'>('cod');
  
  // Local error state
  const [formError, setFormError] = useState<string | null>(null);

  // Auto progression of live status tracking for demo delight!
  useEffect(() => {
    if (!activeOrder) return;

    if (activeOrder.status === 'received') {
      const timer = setTimeout(() => {
        onUpdateActiveOrderStatus('preparing');
      }, 9500);
      return () => clearTimeout(timer);
    } else if (activeOrder.status === 'preparing') {
      const timer = setTimeout(() => {
        onUpdateActiveOrderStatus('on_the_way');
      }, 14000);
      return () => clearTimeout(timer);
    } else if (activeOrder.status === 'on_the_way') {
      const timer = setTimeout(() => {
        onUpdateActiveOrderStatus('delivered');
      }, 16000);
      return () => clearTimeout(timer);
    }
  }, [activeOrder?.status, activeOrder]);

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!fullName.trim() || !phoneNumber.trim() || !deliveryAddress.trim()) {
      setFormError('Please fill out all address and contact details before grilling!');
      return;
    }

    const details: OrderDetails = {
      fullName,
      phoneNumber,
      deliveryAddress,
      paymentMethod,
    };

    const newOrder: ActiveOrder = {
      id: `SMOOK-${Math.floor(100000 + Math.random() * 900000)}`,
      items: [...cartItems],
      subtotal,
      deliveryFee,
      discount,
      tax,
      total,
      details,
      status: 'received',
      placedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    onRegisterActiveOrder(newOrder);
    onClearCart();
  };

  // Status mapping details
  const getStatusStepIndex = (status: string) => {
    switch (status) {
      case 'received': return 0;
      case 'preparing': return 1;
      case 'on_the_way': return 2;
      case 'delivered': return 3;
      default: return 0;
    }
  };

  const steps = [
    { label: 'ACCEPTED', desc: 'Order received & accepted', icon: CheckCircle2 },
    { label: 'SMOKING PIT', desc: 'Sizzling over hot charcoal', icon: Flame },
    { label: 'FLYING OUT', desc: 'Dispatched with delivery rider', icon: Truck },
    { label: 'DROP-OFF', desc: 'Handed over at your gate', icon: Gift },
  ];

  // If order is active, display the magical realtime order tracking board instead!
  if (activeOrder) {
    const activeStepIdx = getStatusStepIndex(activeOrder.status);

    return (
      <div className="relative pt-24 pb-24 md:pb-12 max-w-4xl mx-auto px-6 text-left" id="live-tracking-panel">
        
        {/* Animated outer ring */}
        <div className="bg-surface-container-low border border-brand-primary/20 rounded-3xl p-6 md:p-10 shadow-2xl space-y-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/10 rounded-full blur-2xl pointer-events-none" />
          
          {/* Header Title with animated glowing logo */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-white/5">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#25d366] flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#25d366] animate-ping" /> Real-Time Food Tracker
              </span>
              <h1 className="font-headline text-2xl md:text-3xl font-extrabold text-white mt-1.5 flex items-center gap-2">
                ORDER {activeOrder.id}
              </h1>
              <p className="text-xs text-neutral-400 font-sans mt-1">Placed at {activeOrder.placedAt} • Live Automatic Progressing</p>
            </div>

            <div className="px-4 py-2.5 rounded-xl bg-surface-container-high border border-white/5 text-right shrink-0">
              <span className="text-[10px] text-neutral-400 uppercase font-bold tracking-wider">Final Total</span>
              <p className="text-base font-headline font-extrabold text-brand-primary">${activeOrder.total.toFixed(2)}</p>
            </div>
          </div>

          {/* Interactive Step Timeline indicators */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative" id="timeline-steps-deck">
            {steps.map((st, idx) => {
              const StepIcon = st.icon;
              const isCompleted = idx < activeStepIdx;
              const isActive = idx === activeStepIdx;
              const isUpcoming = idx > activeStepIdx;

              return (
                <div 
                  key={idx}
                  className={`relative p-5 rounded-2xl border transition-all duration-300 flex flex-col justify-between items-start ${
                    isActive 
                      ? 'bg-brand-primary/10 border-brand-primary shadow-lg shadow-brand-primary/5 scale-103' 
                      : isCompleted
                      ? 'bg-emerald-950/15 border-emerald-500/20 opacity-80'
                      : 'bg-surface-container-lowest border-white/5 opacity-55'
                  }`}
                >
                  <div className="flex justify-between items-start w-full">
                    <div className={`p-2 rounded-lg border ${
                      isActive 
                        ? 'bg-brand-primary text-brand-dark border-brand-primary' 
                        : isCompleted
                        ? 'bg-emerald-950 text-emerald-400 border-emerald-500/30'
                        : 'bg-white/5 text-neutral-500 border-white/10'
                    }`}>
                      <StepIcon className={`w-5 h-5 ${isActive ? 'animate-pulse' : ''}`} />
                    </div>
                    {isCompleted && (
                      <span className="text-emerald-400 text-xs font-bold font-sans">✓ DONE</span>
                    )}
                    {isActive && (
                      <span className="text-brand-primary text-[10px] font-headline font-bold uppercase tracking-wider animate-pulse flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-brand-primary animate-ping" /> LIVE
                      </span>
                    )}
                  </div>

                  <div className="mt-4 text-left">
                    <h4 className={`text-sm font-headline font-extrabold uppercase tracking-wider ${
                      isActive ? 'text-brand-primary' : isCompleted ? 'text-neutral-300' : 'text-neutral-500'
                    }`}>
                      {st.label}
                    </h4>
                    <p className="text-xs text-neutral-400 font-sans mt-0.5 leading-relaxed">{st.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Details visual overview */}
          <div className="bg-[#121212] border border-white/5 rounded-2xl p-5 md:p-6 grid grid-cols-1 md:grid-cols-2 gap-6 font-sans text-sm">
            
            <div className="space-y-3">
              <h3 className="font-headline text-xs font-extrabold uppercase tracking-widest text-[#25d366] flex items-center gap-1.5">
                <Truck className="w-4 h-4" /> RECIPIENT INFORMATION
              </h3>
              <div className="space-y-2 text-neutral-300 font-medium text-xs md:text-sm">
                <div>
                  <span className="text-neutral-500 text-xs block font-bold leading-none">Full Name</span>
                  <span className="text-white mt-1.5 inline-block font-sans">{activeOrder.details.fullName}</span>
                </div>
                <div>
                  <span className="text-neutral-500 text-xs block font-bold leading-none">Callback Phone</span>
                  <span className="text-white mt-1.5 inline-block font-sans">{activeOrder.details.phoneNumber}</span>
                </div>
                <div>
                  <span className="text-neutral-500 text-xs block font-bold leading-none">Delivery Destination</span>
                  <p className="text-white mt-1.5 leading-relaxed font-sans">{activeOrder.details.deliveryAddress}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-headline text-xs font-extrabold uppercase tracking-widest text-brand-primary flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" /> ORDER RECEIPT SUMMARY
              </h3>
              
              <div className="bg-[#0a0a0a] rounded-xl p-3 max-h-[148px] overflow-y-auto custom-scrollbar border border-white/5 space-y-2.5">
                {activeOrder.items.map((cartItem) => (
                  <div key={cartItem.id} className="flex justify-between items-center text-xs">
                    <span className="text-neutral-400 font-medium">
                      {cartItem.item.name} <strong className="text-white font-sans">x{cartItem.quantity}</strong>
                    </span>
                    <span className="text-white font-bold font-mono">${(cartItem.item.price * cartItem.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center text-xs">
                <span className="text-neutral-500">Selected Payment Method</span>
                <span className="text-brand-primary uppercase font-headline font-bold text-[11px] tracking-wider">
                  {activeOrder.details.paymentMethod}
                </span>
              </div>
            </div>

          </div>

          {/* Interactive Back / CTA actions */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between pt-4 border-t border-white/5">
            <button
              onClick={() => onNavigate('home')}
              className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-headline text-xs font-bold uppercase transition-colors shrink-0 cursor-pointer border border-white/10"
            >
              &larr; Return to Dashboard
            </button>
            <button
              onClick={() => {
                alert(`Real-time order receipts are currently demoed on screen! Feel free to share order details: ${activeOrder.id}`);
              }}
              className="px-6 py-3 rounded-xl bg-[#25d366]/10 hover:bg-[#25d366]/20 text-[#25d366] font-headline text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Share2 className="w-4 h-4" /> Share Order Tracking
            </button>
          </div>

        </div>

      </div>
    );
  }

  // If no order is active, display the checkout filling form as normal!
  return (
    <div className="relative pt-24 pb-24 md:pb-12 max-w-5xl mx-auto px-6 text-left" id="fill-checkout-block">
      
      <div className="flex items-center gap-3 mb-8">
        <button
          onClick={() => onNavigate('cart')}
          className="p-2 bg-surface-container-high border border-white/5 rounded-xl hover:border-brand-primary transition-colors text-neutral-400 hover:text-white cursor-pointer"
          aria-label="Back to Cart"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">Order Verification</span>
          <h1 className="font-headline text-3xl font-extrabold text-white">COMPLETE YOUR ORDER</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column Form inputs */}
        <div className="lg:col-span-7 bg-surface-container-low border border-white/5 rounded-2xl p-6 shadow-xl space-y-6">
          <h3 className="font-headline font-bold text-sm text-white uppercase tracking-wider border-b border-white/5 pb-2">
            Delivery Drop-off Address &amp; Callback Details
          </h3>

          <form onSubmit={handleSubmitOrder} className="space-y-4 font-sans text-sm">
            
            {/* Input Name */}
            <div className="space-y-1.5">
              <label className="text-xs text-neutral-400 font-bold block" htmlFor="checkout-full-name">Full Recipient Name</label>
              <input
                id="checkout-full-name"
                type="text"
                placeholder="e.g. Liam Cunningham"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-surface-container-lowest border border-white/10 focus:border-brand-primary focus:ring-0 rounded-xl px-4 py-3 text-white outline-none transition-colors"
                required
              />
            </div>

            {/* Input Phone */}
            <div className="space-y-1.5">
              <label className="text-xs text-neutral-400 font-bold block" htmlFor="checkout-phone-number">Callback Mobile Number</label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-600" />
                <input
                  id="checkout-phone-number"
                  type="tel"
                  placeholder="e.g. +92 300 1234567"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full pl-10 bg-surface-container-lowest border border-white/10 focus:border-brand-primary focus:ring-0 rounded-xl px-4 py-3 text-white outline-none transition-colors"
                  required
                />
              </div>
            </div>

            {/* Input Address */}
            <div className="space-y-1.5">
              <label className="text-xs text-neutral-400 font-bold block" htmlFor="checkout-address">Delivery Destination Address</label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-3 w-4 h-4 text-neutral-600" />
                <textarea
                  id="checkout-address"
                  rows={3}
                  placeholder="e.g. Apartment 4B, Beverly Hills Heights, Block G DHA Phase 5..."
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  className="w-full pl-10 bg-surface-container-lowest border border-white/10 focus:border-brand-primary focus:ring-0 rounded-xl px-4 py-3 text-white outline-none transition-colors"
                  required
                />
              </div>
            </div>

            {/* Payment selections */}
            <div className="space-y-3 pt-2">
              <label className="text-xs text-neutral-400 font-bold block">Select Payment Channels</label>
              <div className="grid grid-cols-2 gap-3" id="payment-gateways-grid">
                
                {/* Cash on Delivery option */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('cod')}
                  className={`p-3.5 rounded-xl border text-left flex flex-col justify-between h-20 transition-all cursor-pointer ${
                    paymentMethod === 'cod' 
                      ? 'bg-brand-primary/10 border-brand-primary' 
                      : 'bg-surface-container-lowest border-white/5 hover:border-neutral-800'
                  }`}
                >
                  <label className="text-xs text-neutral-400 font-bold block mb-1">Cash On Delivery</label>
                  <span className="text-xs font-headline font-extrabold text-white flex items-center gap-1">
                    💸 COD Payment
                  </span>
                </button>

                {/* Easypaisa wallet */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('easypaisa')}
                  className={`p-3.5 rounded-xl border text-left flex flex-col justify-between h-20 transition-all cursor-pointer ${
                    paymentMethod === 'easypaisa'
                      ? 'bg-emerald-950/20 border-emerald-500'
                      : 'bg-surface-container-lowest border-white/5 hover:border-neutral-800'
                  }`}
                >
                  <label className="text-xs text-neutral-400 font-bold block mb-1">Easypaisa</label>
                  <span className="text-xs font-headline font-extrabold text-white flex items-center gap-1">
                    💚 Wallet Direct
                  </span>
                </button>

                {/* Jazzcash wallet */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('jazzcash')}
                  className={`p-3.5 rounded-xl border text-left flex flex-col justify-between h-20 transition-all cursor-pointer ${
                    paymentMethod === 'jazzcash'
                      ? 'bg-amber-950/20 border-amber-500'
                      : 'bg-surface-container-lowest border-white/5 hover:border-neutral-800'
                  }`}
                >
                  <label className="text-xs text-neutral-400 font-bold block mb-1">JazzCash</label>
                  <span className="text-xs font-headline font-extrabold text-white flex items-center gap-1">
                    💛 Mobile Pay
                  </span>
                </button>

                {/* Debit Cards */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-3.5 rounded-xl border text-left flex flex-col justify-between h-20 transition-all cursor-pointer ${
                    paymentMethod === 'card'
                      ? 'bg-brand-orange/15 border-brand-orange'
                      : 'bg-surface-container-lowest border-white/5 hover:border-neutral-800'
                  }`}
                >
                  <label className="text-xs text-neutral-400 font-bold block mb-1">Debit / Credit Card</label>
                  <span className="text-xs font-headline font-extrabold text-white flex items-center gap-1">
                    💳 Visa / Mastercard
                  </span>
                </button>

              </div>
            </div>

            {/* Error alerts indicator */}
            {formError && (
              <p className="text-xs font-sans text-red-400 font-medium text-left bg-red-950/20 border border-red-500/20 rounded-xl p-3">
                {formError}
              </p>
            )}

            {/* Simulated Payment Instructions helper */}
            <div className="bg-[#121212] border border-white/5 rounded-xl p-3.5 text-xs text-neutral-400 leading-relaxed space-y-1">
              <h4 className="text-white font-bold font-headline uppercase text-[10px]">Payment Dispatch Alert</h4>
              {paymentMethod === 'cod' && <p>Please keep direct cash proportions ready! Our rider will deliver and collect at your drop-off gate. 🛵</p>}
              {paymentMethod === 'easypaisa' && <p>You will receive a numeric automatic pop-up trigger request on your cell calling verification shortly. Apply password credentials safely! 🔐</p>}
              {paymentMethod === 'jazzcash' && <p>You will receive an OTP and cellular verification request to authorize payment transactions immediately. 🔐</p>}
              {paymentMethod === 'card' && <p>Cards are processed in a sandbox checkout layer with full token security. Payment confirmed immediately. 🔐</p>}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-brand-primary text-brand-dark font-headline font-extrabold text-xs uppercase tracking-widest hover:bg-amber-400 active:scale-95 transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer mt-4"
            >
              CONFIRM &amp; STOKE THE CHIMNEY <ArrowRight className="w-4 h-4" />
            </button>

          </form>
        </div>

        {/* Right Column Checkout summary basket */}
        <div className="lg:col-span-5 bg-surface-container-low border border-white/5 rounded-2xl p-6 shadow-xl space-y-5">
          <h3 className="font-headline font-bold text-sm text-white uppercase tracking-wider border-b border-white/5 pb-2">
            Your Order Receipt
          </h3>

          <div className="divide-y divide-white/5 max-h-[220px] overflow-y-auto custom-scrollbar pr-1 space-y-3 pb-2">
            {cartItems.map((cartItem) => (
              <div 
                key={cartItem.id} 
                className="flex justify-between items-center text-xs pt-3"
              >
                <div className="text-left">
                  <h4 className="font-headline font-semibold text-white leading-none">{cartItem.item.name}</h4>
                  <span className="text-[10px] text-neutral-400 font-sans mt-1.5 inline-block">${cartItem.item.price.toFixed(2)} each</span>
                </div>
                <span className="font-headline text-white font-extrabold text-right shrink-0">
                  {cartItem.quantity}x • ${(cartItem.item.price * cartItem.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="bg-[#0c0c0c] rounded-xl p-4 space-y-2 text-xs font-sans text-neutral-300 font-medium">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="text-white">${subtotal.toFixed(2)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-green-400">
                <span>Applied Discount</span>
                <span>-${discount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Delivery Fee</span>
              <span className="text-white">
                {deliveryFee === 0 ? <strong className="text-green-400 font-headline uppercase text-[10px]">FREE</strong> : `$${deliveryFee.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Estimated Sales Tax (8%)</span>
              <span className="text-white">${tax.toFixed(2)}</span>
            </div>
            <div className="border-t border-white/5 pt-3 mt-1 flex justify-between items-end">
              <span className="font-headline text-xs font-bold uppercase tracking-wider text-neutral-400">Total Price</span>
              <span className="font-headline text-xl font-extrabold text-[#e9c400]">${total.toFixed(2)}</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
