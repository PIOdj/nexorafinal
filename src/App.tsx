/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import type { AuthUser } from './data/accounts';
import {
  loadOrders,
  saveOrders,
  type PurchasedOrder,
  type TransportStageIndex,
} from './data/orders';
import {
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
import { AdminDashboardView } from './components/AdminDashboardView';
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

const CART_STORAGE_KEY = 'nexora_cart_v1';
const PRODUCTS_STORAGE_KEY = 'nexora_products_v1';
const SESSION_STORAGE_KEY = 'nexora_session_v1';

function loadStoredProducts(): Product[] {
  try {
    const raw = window.localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Fallback to default catalog
  }
  return PRODUCTS;
}

function loadStoredSession(): AuthUser | null {
  try {
    const raw = window.localStorage.getItem(SESSION_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.email === 'string' && parsed.role) {
        return parsed as AuthUser;
      }
    }
  } catch {
    // Fallback to logged out
  }
  return null;
}

function parseUrlRoute(availableProducts: Product[]): RouteState {
  const params = new URLSearchParams(window.location.search);
  const rawPage = params.get('page')?.toLowerCase();
  const rawId = params.get('id');
  const rawCategory = params.get('category');

  if (
    rawId &&
    availableProducts.some((p) => p.id.toLowerCase() === rawId.trim().toLowerCase())
  ) {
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
    rawPage === 'account' ||
    rawPage === 'admin'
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

export default function App() {
  const [products, setProducts] = useState<Product[]>(() => loadStoredProducts());
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() =>
    loadStoredSession()
  );
  const [orders, setOrders] = useState<PurchasedOrder[]>(() => loadOrders());
  const [route, setRoute] = useState<RouteState>(() =>
    parseUrlRoute(loadStoredProducts())
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [authPrompt, setAuthPrompt] = useState<string | null>(null);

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
    try {
      window.localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
    } catch {
      // Ignore storage quota errors
    }
  }, [products]);

  useEffect(() => {
    saveOrders(orders);
  }, [orders]);

  useEffect(() => {
    try {
      if (currentUser) {
        window.localStorage.setItem(
          SESSION_STORAGE_KEY,
          JSON.stringify(currentUser)
        );
      } else {
        window.localStorage.removeItem(SESSION_STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [currentUser]);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseUrlRoute(products));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [products]);

  const navigate = (
    page: AppPage,
    options?: {
      category?: string;
      productId?: string;
      accountMode?: 'login' | 'signup' | 'forgot';
    }
  ) => {
    if (page !== 'account') {
      setAuthPrompt(null);
    }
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
    variant = product.variants[0] || 'Standard'
  ) => {
    if (!currentUser) {
      setAuthPrompt('Please log in to buy items.');
      navigate('account', { accountMode: 'login' });
      return;
    }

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

  const handleOpenCartDrawer = () => {
    if (!currentUser) {
      setAuthPrompt('Please log in to view your cart and buy items.');
      navigate('account', { accountMode: 'login' });
      return;
    }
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

  const handleOrderPlaced = (order: PurchasedOrder) => {
    setOrders((prev) => [order, ...prev]);
  };

  const handleAdvanceTransport = (orderNumber: string) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.orderNumber !== orderNumber) return order;
        const nextStage = Math.min(4, order.stageIndex + 1) as TransportStageIndex;
        return { ...order, stageIndex: nextStage };
      })
    );
  };

  const handleResetTransport = (orderNumber: string) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.orderNumber === orderNumber ? { ...order, stageIndex: 0 } : order
      )
    );
  };

  const handleAuthSuccess = (user: AuthUser) => {
    setCurrentUser(user);
    setAuthPrompt(null);
    if (user.role === 'admin') {
      navigate('admin');
    } else {
      navigate('account');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCartDrawerOpen(false);
    setAuthPrompt(null);
    navigate('account', { accountMode: 'login' });
  };

  const handleCreateProduct = (newProduct: Product) => {
    setProducts((prev) => [newProduct, ...prev]);
  };

  const handleUpdateProduct = (updatedProduct: Product) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
    );
    setCartItems((prev) =>
      prev.map((item) =>
        item.productId === updatedProduct.id
          ? {
              ...item,
              name: updatedProduct.name,
              price: updatedProduct.price,
              image: updatedProduct.image,
              categoryLabel: updatedProduct.categoryLabel,
            }
          : item
      )
    );
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    setCartItems((prev) => prev.filter((item) => item.productId !== productId));
  };

  const handleResetCatalog = () => {
    setProducts(PRODUCTS);
  };

  const totalCartCount = currentUser
    ? cartItems.reduce((sum, item) => sum + item.quantity, 0)
    : 0;
  const activeProduct =
    products.find(
      (p) =>
        route.productId &&
        p.id.toLowerCase() === route.productId.trim().toLowerCase()
    ) || products[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#111111]">
      <Header
        currentPage={route.page}
        cartCount={totalCartCount}
        currentUser={currentUser}
        onNavigate={navigate}
        onOpenCartDrawer={handleOpenCartDrawer}
      />

      <main className="flex-1">
        {route.page === 'home' && (
          <HomeView
            products={products}
            onNavigate={navigate}
            onSelectProduct={handleSelectProduct}
            onQuickAdd={(product) =>
              handleAddToCart(product, 1, product.variants[0])
            }
          />
        )}

        {route.page === 'shop' && (
          <ShopView
            products={products}
            selectedCategory={route.category}
            searchQuery={searchQuery}
            onCategoryChange={handleCategoryChange}
            onSearchChange={setSearchQuery}
            onSelectProduct={handleSelectProduct}
            onQuickAdd={(product) =>
              handleAddToCart(product, 1, product.variants[0])
            }
          />
        )}

        {route.page === 'product' && activeProduct && (
          <ProductDetailView
            product={activeProduct}
            products={products}
            isAuthenticated={Boolean(currentUser)}
            onNavigate={navigate}
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddToCart}
          />
        )}

        {route.page === 'about' && <AboutView onNavigate={navigate} />}

        {route.page === 'contact' && (
          <ContactView currentUser={currentUser} onNavigate={navigate} />
        )}

        {route.page === 'cart' && (
          <CartView
            items={cartItems}
            currentUser={currentUser}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
            onOrderPlaced={handleOrderPlaced}
            onNavigate={navigate}
          />
        )}

        {route.page === 'account' && (
          <AccountView
            key={`${route.accountMode}-${currentUser?.id ?? 'guest'}`}
            initialMode={route.accountMode}
            currentUser={currentUser}
            orders={orders}
            authPrompt={authPrompt}
            onAuthSuccess={handleAuthSuccess}
            onLogout={handleLogout}
            onAdvanceTransport={handleAdvanceTransport}
            onResetTransport={handleResetTransport}
            onNavigate={navigate}
          />
        )}

        {route.page === 'admin' &&
          (currentUser?.role === 'admin' ? (
            <AdminDashboardView
              currentUser={currentUser}
              products={products}
              onCreateProduct={handleCreateProduct}
              onUpdateProduct={handleUpdateProduct}
              onDeleteProduct={handleDeleteProduct}
              onResetCatalog={handleResetCatalog}
              onSelectProduct={handleSelectProduct}
              onLogout={handleLogout}
            />
          ) : (
            <AccountView
              key="admin-gate"
              initialMode="login"
              currentUser={currentUser}
              orders={orders}
              authPrompt="Sign in with an Admin account to access the Admin Dashboard."
              onAuthSuccess={handleAuthSuccess}
              onLogout={handleLogout}
              onAdvanceTransport={handleAdvanceTransport}
              onResetTransport={handleResetTransport}
              onNavigate={navigate}
            />
          ))}
      </main>

      <Footer currentUser={currentUser} onNavigate={navigate} />

      <CartDrawer
        isOpen={cartDrawerOpen && Boolean(currentUser)}
        items={cartItems}
        onClose={() => setCartDrawerOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onNavigate={navigate}
      />
    </div>
  );
}
