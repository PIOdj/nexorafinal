import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatPHP } from '../data/products';
import type { AppPage } from './Header';
import { ProductImage } from './ProductImage';

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  image: string;
  categoryLabel: string;
  variant: string;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, variant: string, delta: number) => void;
  onRemoveItem: (productId: string, variant: string) => void;
  onNavigate: (page: AppPage, options?: { productId?: string }) => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onNavigate,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const freeShippingThreshold = 2000;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart Drawer"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/40 backdrop-blur-[1px] transition-opacity"
      />

      {/* Slide-over panel */}
      <div className="relative z-10 w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
        <div className="px-6 py-4 border-b border-black/[0.08] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-[#111111]" />
            <h2 className="text-base font-semibold text-[#111111]">
              Shopping Cart
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart drawer"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#52525B] hover:text-[#111111] hover:bg-black/5 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free shipping indicator */}
        {items.length > 0 && (
          <div className="px-6 py-3 bg-[#FAFAFA] border-b border-black/[0.06] text-xs text-[#52525B]">
            {remainingForFreeShipping === 0 ? (
              <span className="font-medium text-[#15803D]">
                Your order qualifies for free standard delivery.
              </span>
            ) : (
              <span>
                Add{' '}
                <strong className="text-[#111111] tabular-nums">
                  {formatPHP(remainingForFreeShipping)}
                </strong>{' '}
                more for free standard delivery.
              </span>
            )}
          </div>
        )}

        {/* Item list */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-10 h-10 text-[#A1A1AA] stroke-[1.5]" />
              <p className="mt-4 text-base font-medium text-[#111111]">
                Your cart is currently empty
              </p>
              <p className="mt-1 text-sm text-[#52525B]">
                Explore our catalog to add electronics, clothing, or footwear.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate('shop');
                }}
                className="mt-6 px-5 py-2.5 text-sm font-medium text-white bg-[#111111] hover:bg-[#27272A] rounded-lg transition-colors cursor-pointer"
              >
                Browse Products
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.productId}::${item.variant}`}
                className="flex gap-4 pb-5 border-b border-black/[0.06] last:border-b-0"
              >
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate('product', { productId: item.productId });
                  }}
                  className="w-20 h-16 rounded-lg overflow-hidden bg-[#F3F3F1] border border-black/[0.06] shrink-0 cursor-pointer"
                >
                  <ProductImage
                    src={item.image}
                    alt={item.name}
                    categoryLabel={item.categoryLabel}
                  />
                </button>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onNavigate('product', { productId: item.productId });
                      }}
                      className="text-sm font-semibold text-[#111111] hover:text-[#2563EB] truncate text-left cursor-pointer"
                    >
                      {item.name}
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.productId, item.variant)}
                      aria-label={`Remove ${item.name} from cart`}
                      className="text-[#71717A] hover:text-[#DC2626] p-1 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs text-[#71717A] mt-0.5">{item.variant}</p>

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <div className="inline-flex items-center border border-black/15 rounded-md bg-[#FAFAFA]">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateQuantity(item.productId, item.variant, -1)
                        }
                        aria-label="Decrease quantity"
                        className="w-7 h-7 inline-flex items-center justify-center text-[#111111] hover:bg-black/5 cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-7 text-center text-xs font-medium tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateQuantity(item.productId, item.variant, 1)
                        }
                        aria-label="Increase quantity"
                        className="w-7 h-7 inline-flex items-center justify-center text-[#111111] hover:bg-black/5 cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="text-sm font-semibold text-[#111111] tabular-nums">
                      {formatPHP(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer CTA */}
        {items.length > 0 && (
          <div className="p-6 border-t border-black/[0.08] bg-[#FAFAFA] space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#52525B]">Subtotal</span>
              <span className="text-base font-bold text-[#111111] tabular-nums">
                {formatPHP(subtotal)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigate('cart');
              }}
              className="w-full h-12 rounded-lg bg-[#111111] hover:bg-[#27272A] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              View Cart &amp; Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
