import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import type { AuthUser } from '../data/accounts';

export type AppPage =
  | 'home'
  | 'shop'
  | 'product'
  | 'about'
  | 'contact'
  | 'cart'
  | 'account'
  | 'admin';

interface HeaderProps {
  currentPage: AppPage;
  cartCount: number;
  currentUser: AuthUser | null;
  onNavigate: (
    page: AppPage,
    options?: {
      category?: string;
      productId?: string;
      accountMode?: 'login' | 'signup' | 'forgot';
    }
  ) => void;
  onOpenCartDrawer: () => void;
}

function formatDateAndTime(now: Date): { dateText: string; timeText: string } {
  const dateText = now.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  const timeText = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
  return { dateText, timeText };
}

export function Header({
  currentPage,
  cartCount,
  currentUser,
  onNavigate,
  onOpenCartDrawer,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const { dateText, timeText } = formatDateAndTime(now);

  const navLinks: Array<{ page: AppPage; label: string }> = [
    { page: 'home', label: 'Home' },
    { page: 'shop', label: 'Shop' },
    { page: 'about', label: 'About' },
    { page: 'contact', label: 'Contact' },
    currentUser?.role === 'admin'
      ? { page: 'admin', label: 'Admin' }
      : { page: 'account', label: currentUser ? 'Profile' : 'Login' },
  ];

  const handleLinkClick = (page: AppPage) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <>
      {/* Top-left live date & time strip */}
      <div className="bg-[#F3F3F1] border-b border-black/[0.06] text-xs text-[#52525B]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-8 flex items-center justify-between gap-4">
          <time
            dateTime={now.toISOString()}
            className="inline-flex items-center gap-2 tabular-nums whitespace-nowrap"
          >
            <span>{dateText}</span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-[#111111]">{timeText}</span>
          </time>

          {currentUser && (
            <button
              type="button"
              onClick={() =>
                onNavigate(currentUser.role === 'admin' ? 'admin' : 'account')
              }
              className="text-xs text-[#52525B] hover:text-[#111111] truncate cursor-pointer"
            >
              Signed in as{' '}
              <span className="font-medium text-[#111111]">
                {currentUser.name}
              </span>
            </button>
          )}
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-[#FAFAFA]/95 backdrop-blur-sm border-b border-black/[0.08]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand wordmark (single text element) */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="text-xl font-bold tracking-tight text-[#111111] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
          >
            NEXORA<span className="text-[#2563EB]">.</span>
          </button>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {navLinks.map((item) => {
              const isActive =
                currentPage === item.page ||
                (item.page === 'shop' && currentPage === 'product');

              return (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => handleLinkClick(item.page)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] ${
                    isActive
                      ? 'text-[#111111] font-semibold'
                      : 'text-[#52525B] hover:text-[#111111]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[#111111]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action (Cart) + Mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenCartDrawer}
              aria-label={`Open shopping cart with ${cartCount} items`}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#111111] hover:bg-[#27272A] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span>Cart</span>
              <span className="tabular-nums">({cartCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-black/10 text-[#111111] hover:bg-black/5 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-black/[0.08] bg-[#FAFAFA] px-4 py-3">
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {navLinks.map((item) => {
                const isActive = currentPage === item.page;
                return (
                  <button
                    key={item.page}
                    type="button"
                    onClick={() => handleLinkClick(item.page)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors min-h-[44px] cursor-pointer ${
                      isActive
                        ? 'bg-[#111111] text-white'
                        : 'text-[#3F3F46] hover:bg-black/5'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
