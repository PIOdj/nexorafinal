import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Lock,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import type { AuthUser } from '../data/accounts';
import type { PurchasedOrder } from '../data/orders';
import { formatPHP } from '../data/products';
import type { CartItem } from './CartDrawer';
import type { AppPage } from './Header';
import { ProductImage } from './ProductImage';

interface CartViewProps {
  items: CartItem[];
  currentUser: AuthUser | null;
  onUpdateQuantity: (productId: string, variant: string, delta: number) => void;
  onRemoveItem: (productId: string, variant: string) => void;
  onClearCart: () => void;
  onOrderPlaced: (order: PurchasedOrder) => void;
  onNavigate: (
    page: AppPage,
    options?: { productId?: string; accountMode?: 'login' | 'signup' | 'forgot' }
  ) => void;
}

interface ConfirmedOrder {
  orderNumber: string;
  trackingCode: string;
  customerName: string;
  paymentMethod: string;
  total: number;
  itemCount: number;
}

export function CartView({
  items,
  currentUser,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onOrderPlaced,
  onNavigate,
}: CartViewProps) {
  const [customerName, setCustomerName] = useState(currentUser?.name ?? '');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card'>('cod');
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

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
            Log in to buy items
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#52525B] leading-relaxed">
            Please sign in to your NEXORA account to add products to your shopping cart and complete checkout.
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

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingFee = subtotal >= 2000 || subtotal === 0 ? 0 : 99;
  const total = subtotal + shippingFee;

  const handleCheckout = (e: FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const orderNum = `NX-${Math.floor(1000 + Math.random() * 9000)}`;
    const trackingCode = `TRK-${Math.floor(100000 + Math.random() * 900000)}`;
    const count = items.reduce((sum, item) => sum + item.quantity, 0);
    const paymentLabel =
      paymentMethod === 'cod' ? 'Cash on Delivery (COD)' : 'Credit / Debit Card';

    const newOrder: PurchasedOrder = {
      orderNumber: orderNum,
      trackingCode,
      userId: currentUser.id,
      userEmail: currentUser.email,
      customerName: customerName.trim(),
      address: address.trim(),
      postalCode: postalCode.trim(),
      phone: phone.trim(),
      paymentMethod: paymentLabel,
      createdAt: new Date().toISOString(),
      items: items.map((item) => ({ ...item })),
      subtotal,
      shippingFee,
      total,
      stageIndex: 0,
      courierName: 'NEXORA Express Ground',
    };

    onOrderPlaced(newOrder);

    setConfirmedOrder({
      orderNumber: orderNum,
      trackingCode,
      customerName: customerName.trim(),
      paymentMethod: paymentLabel,
      total,
      itemCount: count,
    });
    onClearCart();
  };

  if (confirmedOrder) {
    return (
      <section className="max-w-[760px] mx-auto px-4 sm:px-6 py-16">
        <div className="bg-white border border-black/[0.08] rounded-xl p-8 sm:p-10 text-center">
          <CheckCircle2 className="w-12 h-12 text-[#15803D] mx-auto" />
          <p className="mt-4 text-xs font-medium tracking-[0.12em] uppercase text-[#15803D]">
            Order Confirmed
          </p>
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-[#111111]">
            Order #{confirmedOrder.orderNumber} Confirmed — Preparing Shipment
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#52525B]">
            Thank you, {confirmedOrder.customerName}. Your order of{' '}
            <span className="tabular-nums font-medium text-[#111111]">
              {confirmedOrder.itemCount}
            </span>{' '}
            {confirmedOrder.itemCount === 1 ? 'item' : 'items'} is queued for dispatch.
          </p>

          <dl className="mt-8 pt-6 border-t border-black/[0.08] text-sm max-w-sm mx-auto space-y-2.5 text-left">
            <div className="flex justify-between">
              <dt className="text-[#52525B]">Tracking ID</dt>
              <dd className="font-medium text-[#111111] tabular-nums">
                {confirmedOrder.trackingCode}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#52525B]">Payment Method</dt>
              <dd className="font-medium text-[#111111]">{confirmedOrder.paymentMethod}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#52525B]">Total Paid / Due</dt>
              <dd className="font-semibold text-[#111111] tabular-nums">
                {formatPHP(confirmedOrder.total)}
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setConfirmedOrder(null);
                onNavigate('account');
              }}
              className="px-6 py-3 rounded-lg bg-[#111111] hover:bg-[#27272A] text-white text-sm font-semibold cursor-pointer"
            >
              Track in Profile Dashboard
            </button>
            <button
              type="button"
              onClick={() => {
                setConfirmedOrder(null);
                onNavigate('shop');
              }}
              className="px-6 py-3 rounded-lg bg-white border border-black/15 hover:border-black/40 text-[#111111] text-sm font-medium cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 md:py-14">
      <div className="pb-6 border-b border-black/[0.08] flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#71717A]">
            Checkout
          </p>
          <h1 className="mt-1.5 text-3xl sm:text-4xl font-bold tracking-tight text-[#111111]">
            My Shopping Cart
          </h1>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('shop')}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111111] hover:text-[#2563EB] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Continue Shopping</span>
        </button>
      </div>

      {items.length === 0 ? (
        <div className="mt-12 bg-white border border-black/[0.08] rounded-xl p-12 text-center">
          <ShoppingBag className="w-10 h-10 text-[#A1A1AA] stroke-[1.5] mx-auto" />
          <h2 className="mt-4 text-lg font-semibold text-[#111111]">
            Your cart is currently empty
          </h2>
          <p className="mt-1.5 text-sm text-[#52525B]">
            Add products from our shop to review your order summary and checkout.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="mt-6 inline-flex items-center px-6 py-3 text-sm font-semibold text-white bg-[#111111] hover:bg-[#27272A] rounded-lg transition-colors cursor-pointer"
          >
            Explore Our Products
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Itemized Cart List */}
          <div className="lg:col-span-7 bg-white border border-black/[0.08] rounded-xl divide-y divide-black/[0.06]">
            {items.map((item) => (
              <div
                key={`${item.productId}::${item.variant}`}
                className="p-5 sm:p-6 flex flex-col sm:flex-row gap-5 items-start sm:items-center"
              >
                <button
                  type="button"
                  onClick={() => onNavigate('product', { productId: item.productId })}
                  className="w-28 h-20 rounded-lg overflow-hidden bg-[#F3F3F1] border border-black/[0.06] shrink-0 cursor-pointer"
                >
                  <ProductImage
                    src={item.image}
                    alt={item.name}
                    categoryLabel={item.categoryLabel}
                  />
                </button>

                <div className="flex-1 min-w-0">
                  <p className="text-xs text-[#71717A]">
                    {item.categoryLabel} · {item.variant}
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('product', { productId: item.productId })}
                    className="mt-1 text-base font-semibold text-[#111111] hover:text-[#2563EB] text-left cursor-pointer"
                  >
                    {item.name}
                  </button>
                  <p className="mt-1 text-sm text-[#52525B] tabular-nums">
                    {formatPHP(item.price)} each
                  </p>
                </div>

                <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                  <div className="inline-flex items-center border border-black/15 rounded-lg bg-[#FAFAFA]">
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateQuantity(item.productId, item.variant, -1)
                      }
                      aria-label="Decrease quantity"
                      className="w-9 h-9 inline-flex items-center justify-center text-[#111111] hover:bg-black/5 cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-9 text-center text-sm font-medium tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateQuantity(item.productId, item.variant, 1)
                      }
                      aria-label="Increase quantity"
                      className="w-9 h-9 inline-flex items-center justify-center text-[#111111] hover:bg-black/5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <span className="text-base font-semibold text-[#111111] tabular-nums min-w-[92px] text-right">
                    {formatPHP(item.price * item.quantity)}
                  </span>

                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.productId, item.variant)}
                    aria-label={`Remove ${item.name}`}
                    className="p-2 text-[#71717A] hover:text-[#DC2626] cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Order Summary & Delivery Verification Form */}
          <form
            onSubmit={handleCheckout}
            className="lg:col-span-5 bg-white border border-black/[0.08] rounded-xl p-6 sm:p-7 space-y-6"
          >
            <div>
              <h2 className="text-lg font-semibold text-[#111111]">
                Order Summary
              </h2>
              <dl className="mt-4 space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#52525B]">Subtotal</dt>
                  <dd className="font-medium text-[#111111] tabular-nums">
                    {formatPHP(subtotal)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#52525B]">
                    Standard Delivery (Free over ₱2,000)
                  </dt>
                  <dd className="font-medium text-[#111111] tabular-nums">
                    {shippingFee === 0 ? 'Free' : formatPHP(shippingFee)}
                  </dd>
                </div>
                <div className="pt-3 border-t border-black/[0.08] flex justify-between text-base">
                  <dt className="font-semibold text-[#111111]">Total</dt>
                  <dd className="font-bold text-[#111111] tabular-nums">
                    {formatPHP(total)}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="pt-5 border-t border-black/[0.08] space-y-4">
              <h3 className="text-sm font-semibold text-[#111111]">
                Delivery &amp; Payment Details
              </h3>

              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-medium text-[#3F3F46] mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full h-11 px-3.5 text-sm bg-[#FAFAFA] border border-black/15 rounded-lg focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="checkout-phone"
                    className="block text-xs font-medium text-[#3F3F46] mb-1.5"
                  >
                    Phone Number
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="09XX XXX XXXX"
                    className="w-full h-11 px-3.5 text-sm bg-[#FAFAFA] border border-black/15 rounded-lg focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="checkout-postal"
                    className="block text-xs font-medium text-[#3F3F46] mb-1.5"
                  >
                    Postal Code
                  </label>
                  <input
                    id="checkout-postal"
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="1000"
                    className="w-full h-11 px-3.5 text-sm bg-[#FAFAFA] border border-black/15 rounded-lg focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="checkout-address"
                  className="block text-xs font-medium text-[#3F3F46] mb-1.5"
                >
                  Delivery Address
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Street, Barangay, City"
                  className="w-full h-11 px-3.5 text-sm bg-[#FAFAFA] border border-black/15 rounded-lg focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              <div>
                <span className="block text-xs font-medium text-[#3F3F46] mb-2">
                  Payment Method
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`h-10 px-3 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                      paymentMethod === 'cod'
                        ? 'bg-[#111111] text-white border-[#111111]'
                        : 'bg-[#FAFAFA] text-[#3F3F46] border-black/15'
                    }`}
                  >
                    Cash on Delivery
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`h-10 px-3 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'bg-[#111111] text-white border-[#111111]'
                        : 'bg-[#FAFAFA] text-[#3F3F46] border-black/15'
                    }`}
                  >
                    Card Payment
                  </button>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full h-12 rounded-lg bg-[#111111] hover:bg-[#27272A] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Proceed to Checkout · {formatPHP(total)}
            </button>
          </form>
        </div>
      )}
    </section>
  );
}
