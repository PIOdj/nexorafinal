import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { AppPage } from './Header';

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

export function ContactView() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setName('');
    setEmail('');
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
}

export function AccountView({ initialMode = 'login' }: AccountViewProps) {
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (mode === 'login') {
      setStatusMessage(`Signed in as ${email}.`);
    } else if (mode === 'signup') {
      setStatusMessage(`Account created for ${fullName || email}. Welcome to NEXORA.`);
    } else {
      setStatusMessage(`Password reset instructions sent to ${email}.`);
    }
  };

  return (
    <section className="max-w-[460px] mx-auto px-4 sm:px-6 py-12 md:py-16">
      <div className="bg-white border border-black/[0.08] rounded-xl p-6 sm:p-8">
        <div className="inline-flex items-center gap-1 p-1 bg-[#F1F1EE] rounded-lg mb-6 w-full">
          {(['login', 'signup', 'forgot'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => {
                setMode(tab);
                setStatusMessage(null);
              }}
              className={`flex-1 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                mode === tab
                  ? 'bg-white text-[#111111] shadow-xs'
                  : 'text-[#52525B] hover:text-[#111111]'
              }`}
            >
              {tab === 'login' ? 'Login' : tab === 'signup' ? 'Sign Up' : 'Reset'}
            </button>
          ))}
        </div>

        <h1 className="text-2xl font-bold text-[#111111]">
          {mode === 'login'
            ? 'Welcome Back'
            : mode === 'signup'
              ? 'Create Account'
              : 'Reset Password'}
        </h1>
        <p className="mt-1.5 text-sm text-[#52525B]">
          {mode === 'login'
            ? 'Sign in to manage your NEXORA orders and saved details.'
            : mode === 'signup'
              ? 'Join NEXORA for faster checkout and order updates.'
              : 'Enter your email address to receive a password reset link.'}
        </p>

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
              placeholder="you@example.com"
              className="w-full h-11 px-3.5 text-sm bg-[#FAFAFA] border border-black/15 rounded-lg focus:outline-none focus:border-[#2563EB]"
            />
          </div>

          {mode !== 'forgot' && (
            <div>
              <label htmlFor="acc-password" className="block text-xs font-medium text-[#3F3F46] mb-1.5">
                Password
              </label>
              <input
                id="acc-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full h-11 px-3.5 text-sm bg-[#FAFAFA] border border-black/15 rounded-lg focus:outline-none focus:border-[#2563EB]"
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full h-11 rounded-lg bg-[#111111] hover:bg-[#27272A] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            {mode === 'login'
              ? 'Sign In'
              : mode === 'signup'
                ? 'Create Account'
                : 'Send Reset Link'}
          </button>

          {statusMessage && (
            <div className="pt-2 flex items-center gap-2 text-sm text-[#15803D] font-medium">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{statusMessage}</span>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
