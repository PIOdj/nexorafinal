import { useEffect, useState } from 'react';
import { ArrowLeft, Check, Lock, Minus, Plus, ShoppingBag } from 'lucide-react';
import {
  formatPHP,
  type CategorySlug,
  type Product,
} from '../data/products';
import type { AppPage } from './Header';
import { ProductCard } from './ProductCard';
import { ProductImage } from './ProductImage';

interface ProductDetailViewProps {
  product: Product;
  products: Product[];
  isAuthenticated: boolean;
  onNavigate: (
    page: AppPage,
    options?: { category?: CategorySlug; accountMode?: 'login' | 'signup' | 'forgot' }
  ) => void;
  onSelectProduct: (productId: string) => void;
  onAddToCart: (product: Product, quantity: number, variant: string) => void;
}

export function ProductDetailView({
  product,
  products,
  isAuthenticated,
  onNavigate,
  onSelectProduct,
  onAddToCart,
}: ProductDetailViewProps) {
  const [selectedVariant, setSelectedVariant] = useState(
    product.variants[0] || 'Standard'
  );
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  // Reset local variant/quantity state whenever the user navigates to a different product
  useEffect(() => {
    setSelectedVariant(product.variants[0] || 'Standard');
    setQuantity(1);
    setJustAdded(false);
  }, [product]);

  const relatedProducts = products.filter((p) => p.id !== product.id).slice(0, 3);

  const handleAdd = () => {
    onAddToCart(product, quantity, selectedVariant);
    if (isAuthenticated) {
      setJustAdded(true);
      window.setTimeout(() => setJustAdded(false), 1800);
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 md:py-12">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm text-[#71717A] mb-8">
        <button
          type="button"
          onClick={() => onNavigate('shop')}
          className="inline-flex items-center gap-1.5 text-[#111111] hover:text-[#2563EB] font-medium transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Shop</span>
        </button>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          onClick={() => onNavigate('shop', { category: product.category })}
          className="hover:text-[#111111] transition-colors cursor-pointer"
        >
          {product.categoryLabel}
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-[#111111] font-medium truncate">{product.name}</span>
      </nav>

      {/* Contiguous Purchase Module (Sticky Gallery Left, Purchase Details Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: Product Visual */}
        <div className="lg:col-span-7 lg:sticky lg:top-24">
          <div className="aspect-[4/3] w-full bg-[#F3F3F1] border border-black/[0.08] rounded-xl overflow-hidden">
            <ProductImage
              src={product.image}
              alt={product.name}
              categoryLabel={product.categoryLabel}
            />
          </div>
        </div>

        {/* Right: Product Information & Purchase Controls */}
        <div className="lg:col-span-5 bg-white border border-black/[0.08] rounded-xl p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs text-[#71717A]">
            <span className="uppercase tracking-wider font-medium">
              {product.categoryLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span
              className={`font-medium ${
                product.availability === 'In Stock'
                  ? 'text-[#16A34A]'
                  : 'text-[#B45309]'
              }`}
            >
              {product.availability}
            </span>
          </div>

          <h1
            className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]"
            style={{ textWrap: 'balance' }}
          >
            {product.name}
          </h1>

          <p className="mt-3 text-2xl font-semibold text-[#111111] tabular-nums">
            {formatPHP(product.price)}
          </p>

          <p className="mt-4 text-sm sm:text-base text-[#52525B] leading-relaxed">
            {product.description}
          </p>

          {/* Variant Selector */}
          <div className="mt-6 pt-6 border-t border-black/[0.08]">
            <div className="flex items-center justify-between text-xs mb-2.5">
              <span className="font-medium text-[#111111]">
                {product.variantLabel}
              </span>
              <span className="text-[#71717A]">{selectedVariant}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.variants.map((variant) => {
                const isSelected = variant === selectedVariant;
                return (
                  <button
                    key={variant}
                    type="button"
                    onClick={() => setSelectedVariant(variant)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer min-h-[38px] ${
                      isSelected
                        ? 'bg-[#111111] text-white border-[#111111]'
                        : 'bg-white text-[#3F3F46] border-black/15 hover:border-black/40'
                    }`}
                  >
                    {variant}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity & Add to Cart */}
          <div className="mt-6 pt-6 border-t border-black/[0.08] flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="inline-flex items-center justify-between border border-black/15 rounded-lg bg-[#FAFAFA] h-12 px-2 shrink-0">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#111111] hover:bg-black/5 cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span
                aria-live="polite"
                className="w-10 text-center text-sm font-semibold text-[#111111] tabular-nums"
              >
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                aria-label="Increase quantity"
                className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#111111] hover:bg-black/5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className={`flex-1 h-12 px-6 rounded-lg text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                justAdded
                  ? 'bg-[#15803D] text-white'
                  : 'bg-[#111111] hover:bg-[#27272A] text-white'
              }`}
            >
              {!isAuthenticated ? (
                <>
                  <Lock className="w-4 h-4" />
                  <span>Log in to Buy · {formatPHP(product.price * quantity)}</span>
                </>
              ) : justAdded ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Added to Cart</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Cart · {formatPHP(product.price * quantity)}</span>
                </>
              )}
            </button>
          </div>

          {!isAuthenticated && (
            <p className="mt-3 text-xs text-[#71717A]">
              You must be logged in to purchase items.{' '}
              <button
                type="button"
                onClick={() => onNavigate('account', { accountMode: 'login' })}
                className="text-[#111111] underline underline-offset-4 hover:text-[#2563EB] cursor-pointer"
              >
                Log in or sign up
              </button>
            </p>
          )}

          {/* Specifications Table */}
          <div className="mt-8 pt-6 border-t border-black/[0.08]">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#71717A] mb-3">
              Specifications
            </h2>
            <dl className="divide-y divide-black/[0.06] text-sm">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="py-2.5 flex items-center justify-between gap-4"
                >
                  <dt className="text-[#52525B]">{spec.label}</dt>
                  <dd className="font-medium text-[#111111] text-right tabular-nums">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Other Products Section — each links to its own Product Detail page */}
      {relatedProducts.length > 0 && (
        <section className="mt-20 pt-14 border-t border-black/[0.08]">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#71717A]">
                Keep Exploring
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#111111]">
                More from NEXORA
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="text-sm font-medium text-[#111111] hover:text-[#2563EB] transition-colors cursor-pointer"
            >
              Browse All
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {relatedProducts.map((related) => (
              <ProductCard
                key={related.id}
                product={related}
                onSelectProduct={onSelectProduct}
                onQuickAdd={(item) => onAddToCart(item, 1, item.variants[0])}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
