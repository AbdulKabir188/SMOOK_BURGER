/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { BottomNav } from './components/BottomNav';
import { NavigationSidebar } from './components/NavigationSidebar';
import { HomeView } from './components/HomeView';
import { MenuView } from './components/MenuView';
import { CartView } from './components/CartView';
import { CheckoutView } from './components/CheckoutView';
import { StoryView } from './components/StoryView';
import { TribeView } from './components/TribeView';
import { ContactView } from './components/ContactView';
import { CartItem, MenuItem, Review, ActiveOrder } from './types';
import { INITIAL_REVIEWS } from './data';

export default function App() {
  const [currentView, setCurrentView] = useState<string>('home');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  
  // Applied Coupon State
  const [appliedDiscountPercentage, setAppliedDiscountPercentage] = useState<number>(0);
  const [appliedDiscountCode, setAppliedDiscountCode] = useState<string>('');

  // Active Live Order Tracker State
  const [activeOrder, setActiveOrder] = useState<ActiveOrder | null>(null);

  // Auto scroll to top upon view navigation steps
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView]);

  // Aggregate item count in cart
  const cartCount = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }, [cartItems]);

  // Calculations for checkout summing
  const subtotal = useMemo(() => {
    return cartItems.reduce((acc, c) => acc + c.item.price * c.quantity, 0);
  }, [cartItems]);

  const deliveryFee = subtotal > 35 ? 0 : 4.99;
  const discountAmount = subtotal * (appliedDiscountPercentage / 100);
  const tax = (subtotal - discountAmount) * 0.08;
  const total = subtotal - discountAmount + deliveryFee + tax;

  // Shopping Bag Actions
  const handleAddToCart = (item: MenuItem) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((i) => i.item.id === item.id);
      if (existing) {
        return prevItems.map((i) =>
          i.item.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prevItems, { id: `cart-item-${Date.now()}-${item.id}`, item, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (cartItemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      handleRemoveItem(cartItemId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === cartItemId ? { ...item, quantity: newQuantity } : item))
    );
  };

  const handleRemoveItem = (cartItemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== cartItemId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleSetAppliedDiscount = (percentage: number, code: string) => {
    setAppliedDiscountPercentage(percentage);
    setAppliedDiscountCode(code);
  };

  // Live order tracker actions
  const handleRegisterActiveOrder = (order: ActiveOrder) => {
    setActiveOrder(order);
    setCurrentView('checkout');
  };

  const handleUpdateActiveOrderStatus = (status: 'received' | 'preparing' | 'on_the_way' | 'delivered') => {
    setActiveOrder((prev) => {
      if (!prev) return null;
      return { ...prev, status };
    });
  };

  // Add review to community guestbook feed board
  const handleAddReview = (newReview: Review) => {
    setReviews((prev) => [newReview, ...prev]);
  };

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-[#e5e2e1] selection:bg-brand-primary selection:text-brand-dark flex flex-col justify-between">
      
      {/* 1. Sticky Navigation Header */}
      <Header 
        currentView={currentView}
        onNavigate={setCurrentView}
        cartCount={cartCount}
        onOpenSidebar={() => setSidebarOpen(true)}
      />

      {/* 2. Sliding Navigation Hamburger Drawer */}
      <NavigationSidebar 
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        currentView={currentView}
        onNavigate={setCurrentView}
      />

      {/* 3. Main Dynamic views viewport container */}
      <main className="flex-1 w-full relative">
        {currentView === 'home' && (
          <HomeView 
            onNavigate={setCurrentView}
            onAddToCart={handleAddToCart}
          />
        )}

        {currentView === 'menu' && (
          <MenuView 
            onAddToCart={handleAddToCart}
          />
        )}

        {currentView === 'cart' && (
          <CartView 
            cartItems={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
            onNavigate={setCurrentView}
            onAddToCart={handleAddToCart}
            onSetAppliedDiscount={handleSetAppliedDiscount}
            appliedDiscountPercentage={appliedDiscountPercentage}
            appliedDiscountCode={appliedDiscountCode}
          />
        )}

        {currentView === 'checkout' && (
          <CheckoutView 
            cartItems={cartItems}
            subtotal={subtotal}
            deliveryFee={deliveryFee}
            discount={discountAmount}
            tax={tax}
            total={total}
            onClearCart={handleClearCart}
            onNavigate={setCurrentView}
            onRegisterActiveOrder={handleRegisterActiveOrder}
            activeOrder={activeOrder}
            onUpdateActiveOrderStatus={handleUpdateActiveOrderStatus}
          />
        )}

        {currentView === 'story' && (
          <StoryView />
        )}

        {currentView === 'tribe' && (
          <TribeView 
            reviews={reviews}
            onAddReview={handleAddReview}
          />
        )}

        {currentView === 'contact' && (
          <ContactView />
        )}
      </main>

      {/* 4. Elegant custom desktop footer */}
      <Footer onNavigate={setCurrentView} />

      {/* 5. Mobile bottom actions dock */}
      <BottomNav 
        currentView={currentView}
        onNavigate={setCurrentView}
        cartCount={cartCount}
      />

    </div>
  );
}
