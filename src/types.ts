/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  category: 'burgers' | 'shawarma' | 'rolls' | 'bbq' | 'deals';
  image: string;
  badge?: string;
  tag?: string;
  isSpicy?: boolean;
  isHot?: boolean;
  isChefChoice?: boolean;
}

export interface CartItem {
  id: string;
  item: MenuItem;
  quantity: number;
}

export interface Review {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  text: string;
  time: string;
  tags?: string[];
  image?: string;
  isVerified?: boolean;
}

export interface OrderDetails {
  fullName: string;
  phoneNumber: string;
  deliveryAddress: string;
  paymentMethod: 'easypaisa' | 'jazzcash' | 'card' | 'cod';
}

export interface ActiveOrder {
  id: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  tax: number;
  total: number;
  details: OrderDetails;
  status: 'received' | 'preparing' | 'on_the_way' | 'delivered';
  placedAt: string;
}
