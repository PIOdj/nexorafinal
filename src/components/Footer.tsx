import type { AuthUser } from '../data/accounts';
import type { AppPage } from './Header';

interface FooterProps {
  currentUser: AuthUser | null;
  onNavigate: (
    page: AppPage,
    options?: { category?: string; accountMode?: 'login' | 'signup' | 'forgot' }
  ) => void;
}

export function Footer({ currentUser, onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-black/[0.08] bg-white mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2 max-w-sm">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="text-xl font-bold tracking-tight text-[#111111] cursor-pointer"
            >
              NEXORA<span className="text-[#2563EB]">.</span>
            </button>
            <p className="mt-3 text-sm text-[#52525B] leading-relaxed">
              Discover More. Shop Smarter. Curated everyday electronics, structured apparel, leather footwear, and commuter essentials.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#111111] mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-[#52525B]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#111111] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#111111] transition-colors cursor-pointer"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="hover:text-[#111111] transition-colors cursor-pointer"
                >
                  Shop
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#111111] transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#111111] mb-4">Account</h3>
            <ul className="space-y-2.5 text-sm text-[#52525B]">
              {currentUser?.role === 'admin' && (
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('admin')}
                    className="hover:text-[#111111] font-medium text-[#2563EB] transition-colors cursor-pointer"
                  >
                    Admin Dashboard
                  </button>
                </li>
              )}
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('account', { accountMode: 'login' })}
                  className="hover:text-[#111111] transition-colors cursor-pointer"
                >
                  {currentUser ? 'Profile Dashboard' : 'Login'}
                </button>
              </li>
              {!currentUser && (
                <>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('account', { accountMode: 'signup' })}
                      className="hover:text-[#111111] transition-colors cursor-pointer"
                    >
                      Sign Up
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('account', { accountMode: 'forgot' })}
                      className="hover:text-[#111111] transition-colors cursor-pointer"
                    >
                      Forgot Password
                    </button>
                  </li>
                </>
              )}
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('cart')}
                  className="hover:text-[#111111] transition-colors cursor-pointer"
                >
                  Shopping Cart
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-black/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#71717A]">
          <p>&copy; 2026 NEXORA. All Rights Reserved.</p>
          <p>Prices shown in Philippine Peso (₱)</p>
        </div>
      </div>
    </footer>
  );
}
