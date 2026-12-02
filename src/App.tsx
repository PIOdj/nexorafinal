/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  getProductById,
  normalizeCategorySlug,
  PRODUCTS,
  type CategorySlug,
  type Product,
} from './data/products';
import { Header, type AppPage } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { ShopView } from './components/ShopView';
import { ProductDetailView } from './components/ProductDetailView';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { CartView } from './components/CartView';
import {
  AboutView,
  AccountView,
  ContactView,
} from './components/AboutContactAccount';

interface RouteState {
  page: AppPage;
  productId: string | null;
  category: CategorySlug;
  accountMode: 'login' | 'signup' | 'forgot';
}

function parseUrlRoute(): RouteState {
  const params = new URLSearchParams(window.location.search);
  const rawPage = params.get('page')?.toLowerCase();
  const rawId = params.get('id');
  const rawCategory = params.get('category');

  // If ?id=<productId> is present (even without ?page=product), resolve straight to that product
  if (rawId && getProductById(rawId)) {
    return {
      page: 'product',
      productId: rawId,
      category: 'all',
      accountMode: 'login',
    };
  }

  if (
    rawPage === 'shop' ||
    rawPage === 'about' ||
    rawPage === 'contact' ||
    rawPage === 'cart' ||
    rawPage === 'account'
  ) {
    return {
      page: rawPage,
      productId: null,
      category: normalizeCategorySlug(rawCategory),
      accountMode: 'login',
    };
  }

  if (rawCategory) {
    return {
      page: 'shop',
      productId: null,
      category: normalizeCategorySlug(rawCategory),
      accountMode: 'login',
    };
  }

  return {
    page: 'home',
    productId: null,
    category: 'all',
    accountMode: 'login',
  };
}

function syncUrl(route: RouteState) {
  const params = new URLSearchParams();
  if (route.page === 'product' && route.productId) {
    params.set('page', 'product');
    params.set('id', route.productId);
  } else if (route.page === 'shop') {
    params.set('page', 'shop');
    if (route.category !== 'all') {
      params.set('category', route.category);
    }
  } else if (route.page !== 'home') {
    params.set('page', route.page);
  }

  const query = params.toString();
  const nextUrl = query ? `${window.location.pathname}?${query}` : window.location.pathname;
  window.history.pushState(route, '', nextUrl);
}

const CART_STORAGE_KEY = 'nexora_cart_v1';

export default function App() {
  const [route, setRoute] = useState<RouteState>(() => parseUrlRoute());
  const [searchQuery, setSearchQuery] = useState('');
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore malformed storage
    }
    return [];
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseUrlRoute());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (
    page: AppPage,
    options?: {
      category?: string;
      productId?: string;
      accountMode?: 'login' | 'signup' | 'forgot';
    }
  ) => {
    const nextRoute: RouteState = {
      page,
      productId: options?.productId ?? null,
      category: normalizeCategorySlug(options?.category),
      accountMode: options?.accountMode ?? 'login',
    };
    setRoute(nextRoute);
    syncUrl(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProduct = (productId: string) => {
    navigate('product', { productId });
  };

  const handleCategoryChange = (category: CategorySlug) => {
    navigate('shop', { category });
  };

  const handleAddToCart = (
    product: Product,
    quantity = 1,
    variant = product.variants[0]
  ) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.productId === product.id && item.variant === variant
      );
      if (existingIndex >= 0) {
        return prev.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: Math.min(20, item.quantity + quantity) }
            : item
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          categoryLabel: product.categoryLabel,
          variant,
          quantity,
        },
      ];
    });
    setCartDrawerOpen(true);
  };

  const handleUpdateQuantity = (
    productId: string,
    variant: string,
    delta: number
  ) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.variant === variant
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, variant: string) => {
    setCartItems((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.variant === variant)
      )
    );
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const activeProduct = getProductById(route.productId) || PRODUCTS[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#111111]">
      <Header
        currentPage={route.page}
        cartCount={totalCartCount}
        onNavigate={navigate}
        onOpenCartDrawer={() => setCartDrawerOpen(true)}
      />

      <main className="flex-1">
        {route.page === 'home' && (
          <HomeView
            onNavigate={navigate}
            onSelectProduct={handleSelectProduct}
            onQuickAdd={(product) => handleAddToCart(product, 1, product.variants[0])}
          />
        )}

        {route.page === 'shop' && (
          <ShopView
            selectedCategory={route.category}
            searchQuery={searchQuery}
            onCategoryChange={handleCategoryChange}
            onSearchChange={setSearchQuery}
            onSelectProduct={handleSelectProduct}
            onQuickAdd={(product) => handleAddToCart(product, 1, product.variants[0])}
          />
        )}

        {route.page === 'product' && (
          <ProductDetailView
            product={activeProduct}
            onNavigate={navigate}
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddToCart}
          />
        )}

        {route.page === 'about' && <AboutView onNavigate={navigate} />}

        {route.page === 'contact' && <ContactView />}

        {route.page === 'cart' && (
          <CartView
            items={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
            onNavigate={navigate}
          />
        )}

        {route.page === 'account' && (
          <AccountView key={route.accountMode} initialMode={route.accountMode} />
        )}
      </main>

      <Footer onNavigate={navigate} />

      <CartDrawer
        isOpen={cartDrawerOpen}
        items={cartItems}
        onClose={() => setCartDrawerOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onNavigate={navigate}
      />
    </div>
  );
}
