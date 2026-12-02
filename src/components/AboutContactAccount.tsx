import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  ShieldCheck,
  User,
} from 'lucide-react';
import {
  authenticateAccount,
  DEMO_ADMIN_CREDENTIALS,
  DEMO_USER_CREDENTIALS,
  registerAccount,
  resetAccountPassword,
  type AuthUser,
} from '../data/accounts';
import type { PurchasedOrder } from '../data/orders';
import type { AppPage } from './Header';
import { ProfileDashboardView } from './ProfileDashboardView';

interface AboutViewProps {
  onNavigate: (page: AppPage) => void;
}

export function AboutView({ onNavigate }: AboutViewProps) {
  return (
    <section className="max-w-[960px] mx-auto px-4 sm:px-6 py-12 md:py-16">
      <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#71717A]">
        Our Story
      </p>
      <h1
        className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#111111]"
        style={{ textWrap: 'balance' }}
      >
        About NEXORA
      </h1>
      <p className="mt-5 text-base sm:text-lg text-[#52525B] leading-relaxed">
        Welcome to NEXORA, your online shopping destination. We aim to make shopping simple, convenient, and enjoyable by bringing carefully selected everyday products together in one organized storefront.
      </p>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10 pt-10 border-t border-black/[0.08]">
        <div>
          <h2 className="text-xl font-semibold text-[#111111]">Our Mission</h2>
          <p className="mt-3 text-sm sm:text-base text-[#52525B] leading-relaxed">
            Our mission is to provide customers with an easy and accessible online shopping experience through dependable products, transparent pricing, and responsive service.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-[#111111]">Our Vision</h2>
          <p className="mt-3 text-sm sm:text-base text-[#52525B] leading-relaxed">
            We envision becoming a trusted online retail platform where customers can discover everyday essentials across electronics, apparel, footwear, and carry goods with confidence.
          </p>
        </div>
      </div>

      <div className="mt-10 pt-10 border-t border-black/[0.08]">
        <h2 className="text-xl font-semibold text-[#111111]">Why Choose NEXORA?</h2>
        <p className="mt-3 text-sm sm:text-base text-[#52525B] leading-relaxed max-w-2xl">
          NEXORA offers organized product categories, detailed product specifications, instant search filtering, and a streamlined shopping cart built for effortless browsing on any device.
        </p>

        <button
          type="button"
          onClick={() => onNavigate('shop')}
          className="mt-8 inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#111111] hover:bg-[#27272A] rounded-lg transition-colors cursor-pointer"
        >
          <span>Explore Our Products</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}

interface ContactViewProps {
  currentUser: AuthUser | null;
  onNavigate: (
    page: AppPage,
    options?: { accountMode?: 'login' | 'signup' | 'forgot' }
  ) => void;
}

export function ContactView({ currentUser, onNavigate }: ContactViewProps) {
  const [name, setName] = useState(currentUser?.name ?? '');
  const [email, setEmail] = useState(currentUser?.email ?? '');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!currentUser) {
    return (
      <section className="max-w-[640px] mx-auto px-4 sm:px-6 py-14 md:py-20">
        <div className="bg-white border border-black/[0.08] rounded-xl p-8 sm:p-10 text-center">
          <div className="w-12 h-12 rounded-full bg-[#F3F3F1] border border-black/[0.08] flex items-center justify-center mx-auto">
            <Lock className="w-5 h-5 text-[#111111]" />
          </div>
          <p className="mt-4 text-xs font-medium tracking-[0.12em] uppercase text-[#71717A]">
            Account Required
          </p>
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
            Log in to use Contact Us
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#52525B] leading-relaxed">
            Please sign in to your NEXORA account before sending a message to our customer support desk.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('account', { accountMode: 'login' })}
              className="px-6 py-3 text-sm font-semibold text-white bg-[#111111] hover:bg-[#27272A] rounded-lg transition-colors cursor-pointer"
            >
              Log In
            </button>
            <button
              type="button"
              onClick={() => onNavigate('account', { accountMode: 'signup' })}
              className="px-6 py-3 text-sm font-medium text-[#111111] bg-white border border-black/15 hover:border-black/40 rounded-lg transition-colors cursor-pointer"
            >
              Sign Up
            </button>
          </div>
        </div>
      </section>
    );
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setSubject('');
    setMessage('');
  };

  return (
    <section className="max-w-[720px] mx-auto px-4 sm:px-6 py-12 md:py-16">
      <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#71717A]">
        Customer Desk
      </p>
      <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#111111]">
        Contact Us
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[#52525B]">
        Have questions about a product or order? Send us a note and our team will respond promptly.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 bg-white border border-black/[0.08] rounded-xl p-6 sm:p-8 space-y-5"
      >
        <div>
          <label htmlFor="contact-name" className="block text-xs font-medium text-[#3F3F46] mb-1.5">
            Full Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="w-full h-11 px-3.5 text-sm bg-[#FAFAFA] border border-black/15 rounded-lg focus:outline-none focus:border-[#2563EB]"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-xs font-medium text-[#3F3F46] mb-1.5">
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full h-11 px-3.5 text-sm bg-[#FAFAFA] border border-black/15 rounded-lg focus:outline-none focus:border-[#2563EB]"
          />
        </div>

        <div>
          <label htmlFor="contact-subject" className="block text-xs font-medium text-[#3F3F46] mb-1.5">
            Subject
          </label>
          <input
            id="contact-subject"
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Enter subject"
            className="w-full h-11 px-3.5 text-sm bg-[#FAFAFA] border border-black/15 rounded-lg focus:outline-none focus:border-[#2563EB]"
          />
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-xs font-medium text-[#3F3F46] mb-1.5">
            Message
          </label>
          <textarea
            id="contact-message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your message..."
            className="w-full p-3.5 text-sm bg-[#FAFAFA] border border-black/15 rounded-lg focus:outline-none focus:border-[#2563EB]"
          />
        </div>

        <button
          type="submit"
          className="px-6 py-3 text-sm font-semibold text-white bg-[#111111] hover:bg-[#27272A] rounded-lg transition-colors cursor-pointer"
        >
          Send Message
        </button>

        {submitted && (
          <div className="pt-2 flex items-center gap-2 text-sm text-[#15803D] font-medium">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Thank you for reaching out. Your message has been received.</span>
          </div>
        )}
      </form>
    </section>
  );
}

interface AccountViewProps {
  initialMode?: 'login' | 'signup' | 'forgot';
  currentUser: AuthUser | null;
  orders: PurchasedOrder[];
  authPrompt?: string | null;
  onAuthSuccess: (user: AuthUser) => void;
  onLogout: () => void;
  onAdvanceTransport: (orderNumber: string) => void;
  onResetTransport: (orderNumber: string) => void;
  onNavigate: (page: AppPage, options?: { productId?: string }) => void;
}

export function AccountView({
  initialMode = 'login',
  currentUser,
  orders,
  authPrompt,
  onAuthSuccess,
  onLogout,
  onAdvanceTransport,
  onResetTransport,
  onNavigate,
}: AccountViewProps) {
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  if (currentUser) {
    return (
      <ProfileDashboardView
        currentUser={currentUser}
        orders={orders}
        onAdvanceTransport={onAdvanceTransport}
        onResetTransport={onResetTransport}
        onNavigate={onNavigate}
        onLogout={onLogout}
      />
    );
  }

  const switchMode = (nextMode: 'login' | 'signup' | 'forgot') => {
    setMode(nextMode);
    setErrorMessage(null);
    setStatusMessage(null);
  };

  const handleAutoFillUser = () => {
    setMode('login');
    setEmail(DEMO_USER_CREDENTIALS.email);
    setPassword(DEMO_USER_CREDENTIALS.password);
    setErrorMessage(null);
    setStatusMessage('Customer credentials filled. Click Log In to continue.');
  };

  const handleAutoFillAdmin = () => {
    setMode('login');
    setEmail(DEMO_ADMIN_CREDENTIALS.email);
    setPassword(DEMO_ADMIN_CREDENTIALS.password);
    setErrorMessage(null);
    setStatusMessage('Admin credentials filled. Click Log In to open Admin Dashboard.');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);

    if (mode === 'login') {
      const result = authenticateAccount(email, password);
      if (!result.ok) {
        setErrorMessage(result.error);
        return;
      }
      onAuthSuccess(result.user);
      return;
    }

    if (mode === 'signup') {
      if (password !== confirmPassword) {
        setErrorMessage('Passwords do not match.');
        return;
      }
      const result = registerAccount({ name: fullName, email, password });
      if (!result.ok) {
        setErrorMessage(result.error);
        return;
      }
      onAuthSuccess(result.user);
      return;
    }

    // Forgot Password flow
    if (password !== confirmPassword) {
      setErrorMessage('New passwords do not match.');
      return;
    }
    const resetResult = resetAccountPassword({ email, newPassword: password });
    if (!resetResult.ok) {
      setErrorMessage(resetResult.error);
      return;
    }
    setMode('login');
    setPassword('');
    setConfirmPassword('');
    setStatusMessage('Password updated. You can now log in with your new password.');
  };

  return (
    <section className="max-w-[480px] mx-auto px-4 sm:px-6 py-12 md:py-16">
      {authPrompt && (
        <div className="mb-4 px-4 py-3 rounded-lg bg-white border border-[#2563EB]/30 text-sm text-[#111111]">
          {authPrompt}
        </div>
      )}

      <div className="bg-white border border-black/[0.08] rounded-xl p-6 sm:p-8">
        {/* Mode switcher */}
        <div className="inline-flex items-center gap-1 p-1 bg-[#F1F1EE] rounded-lg mb-6 w-full">
          {(['login', 'signup', 'forgot'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => switchMode(tab)}
              className={`flex-1 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                mode === tab
                  ? 'bg-white text-[#111111] shadow-xs'
                  : 'text-[#52525B] hover:text-[#111111]'
              }`}
            >
              {tab === 'login'
                ? 'Log In'
                : tab === 'signup'
                  ? 'Sign Up'
                  : 'Forgot Password'}
            </button>
          ))}
        </div>

        <h1 className="text-2xl font-bold text-[#111111]">
          {mode === 'login'
            ? 'Log in to NEXORA'
            : mode === 'signup'
              ? 'Create an Account'
              : 'Reset Your Password'}
        </h1>
        <p className="mt-1.5 text-sm text-[#52525B]">
          {mode === 'login'
            ? 'Log in to buy products, contact support, or manage listings.'
            : mode === 'signup'
              ? 'Register a customer account to shop and contact support.'
              : 'Enter your registered email and choose a new password.'}
        </p>

        {/* Auto-fill controls for User & Admin accounts */}
        {mode === 'login' && (
          <div className="mt-5 p-3.5 rounded-lg bg-[#FAFAFA] border border-black/[0.08]">
            <p className="text-xs font-medium text-[#52525B] mb-2.5">
              Quick Auto-Fill Accounts
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleAutoFillUser}
                className="inline-flex items-center justify-center gap-1.5 h-9 px-3 text-xs font-medium text-[#111111] bg-white border border-black/15 hover:border-[#111111] rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                <User className="w-3.5 h-3.5" />
                <span>Auto-fill User</span>
              </button>
              <button
                type="button"
                onClick={handleAutoFillAdmin}
                className="inline-flex items-center justify-center gap-1.5 h-9 px-3 text-xs font-medium text-[#111111] bg-white border border-black/15 hover:border-[#2563EB] rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>Auto-fill Admin</span>
              </button>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {mode === 'signup' && (
            <div>
              <label htmlFor="acc-name" className="block text-xs font-medium text-[#3F3F46] mb-1.5">
                Full Name
              </label>
              <input
                id="acc-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full h-11 px-3.5 text-sm bg-[#FAFAFA] border border-black/15 rounded-lg focus:outline-none focus:border-[#2563EB]"
              />
            </div>
          )}

          <div>
            <label htmlFor="acc-email" className="block text-xs font-medium text-[#3F3F46] mb-1.5">
              Email Address
            </label>
            <input
              id="acc-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@nexora.com"
              className="w-full h-11 px-3.5 text-sm bg-[#FAFAFA] border border-black/15 rounded-lg focus:outline-none focus:border-[#2563EB]"
            />
          </div>

          <div>
            <label htmlFor="acc-password" className="block text-xs font-medium text-[#3F3F46] mb-1.5">
              {mode === 'forgot' ? 'New Password' : 'Password'}
            </label>
            <div className="relative">
              <input
                id="acc-password"
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={mode === 'forgot' ? 'Enter new password' : 'Enter your password'}
                className="w-full h-11 pl-3.5 pr-10 text-sm bg-[#FAFAFA] border border-black/15 rounded-lg focus:outline-none focus:border-[#2563EB]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#71717A] hover:text-[#111111] cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {(mode === 'signup' || mode === 'forgot') && (
            <div>
              <label htmlFor="acc-confirm" className="block text-xs font-medium text-[#3F3F46] mb-1.5">
                {mode === 'forgot' ? 'Confirm New Password' : 'Confirm Password'}
              </label>
              <input
                id="acc-confirm"
                type={showPassword ? 'text' : 'password'}
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
                className="w-full h-11 px-3.5 text-sm bg-[#FAFAFA] border border-black/15 rounded-lg focus:outline-none focus:border-[#2563EB]"
              />
            </div>
          )}

          {errorMessage && (
            <p role="alert" className="text-sm text-[#DC2626] font-medium">
              {errorMessage}
            </p>
          )}

          {statusMessage && (
            <div className="flex items-center gap-2 text-sm text-[#15803D] font-medium">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{statusMessage}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full h-11 rounded-lg bg-[#111111] hover:bg-[#27272A] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            {mode === 'login'
              ? 'Log In'
              : mode === 'signup'
                ? 'Create Account'
                : 'Reset Password'}
          </button>

          {mode === 'login' && (
            <div className="pt-2 flex items-center justify-between text-xs text-[#52525B]">
              <button
                type="button"
                onClick={() => switchMode('forgot')}
                className="hover:text-[#111111] underline underline-offset-4 cursor-pointer"
              >
                Forgot password?
              </button>
              <button
                type="button"
                onClick={() => switchMode('signup')}
                className="hover:text-[#111111] underline underline-offset-4 cursor-pointer"
              >
                New here? Sign up
              </button>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
