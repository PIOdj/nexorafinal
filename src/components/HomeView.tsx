import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { formatPHP, type CategorySlug, type Product } from '../data/products';
import type { AppPage } from './Header';
import { ProductCard } from './ProductCard';
import { ProductImage } from './ProductImage';

interface HomeViewProps {
  products: Product[];
  onNavigate: (page: AppPage, options?: { category?: CategorySlug; productId?: string }) => void;
  onSelectProduct: (productId: string) => void;
  onQuickAdd: (product: Product) => void;
}

const CATEGORY_CARDS: Array<{
  slug: Exclude<CategorySlug, 'all'>;
  title: string;
  subtitle: string;
  image: string;
}> = [
  {
    slug: 'electronics',
    title: 'Electronics',
    subtitle: 'Audio & Smart Wearables',
    image: '/src/assets/images/nexora_headphones_1796217945661.jpg',
  },
  {
    slug: 'clothing',
    title: 'Clothing',
    subtitle: 'Organic Cotton & Fleece',
    image: '/src/assets/images/nexora_shirt_1796217945502.jpg',
  },
  {
    slug: 'footwear',
    title: 'Footwear',
    subtitle: 'Minimal Leather Sneakers',
    image: '/src/assets/images/nexora_sneakers_1796217944942.jpg',
  },
  {
    slug: 'accessories',
    title: 'Accessories',
    subtitle: 'Commuter Packs & Carry',
    image: '/src/assets/images/nexora_backpack_1796217945743.jpg',
  },
];

export function HomeView({
  products,
  onNavigate,
  onSelectProduct,
  onQuickAdd,
}: HomeViewProps) {
  const featuredList = products.filter((p) => p.featured);
  const featuredProducts =
    featuredList.length > 0 ? featuredList : products.slice(0, 3);
  const [heroActiveIndex, setHeroActiveIndex] = useState(0);
  const safeIndex = heroActiveIndex < featuredProducts.length ? heroActiveIndex : 0;
  const activeHeroProduct = featuredProducts[safeIndex] || products[0];

  return (
    <div>
      {/* 1. Storefront Hero */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 pb-16 md:pt-14 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#2563EB]">
                Welcome to NEXORA
              </p>

              <h1
                className="mt-4 font-bold tracking-tight text-[#111111] leading-[1.08]"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.65rem)',
                  textWrap: 'balance',
                }}
              >
                Discover More. Shop Smarter.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#52525B] leading-relaxed max-w-xl">
                Explore carefully selected electronics, structured apparel, leather footwear, and everyday commuter essentials designed for modern living.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#111111] hover:bg-[#27272A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {activeHeroProduct && (
                  <button
                    type="button"
                    onClick={() => onSelectProduct(activeHeroProduct.id)}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#111111] bg-white border border-black/15 hover:border-black/40 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
                  >
                    <span>Inspect {activeHeroProduct.name}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Interactive Featured Spotlight Switcher */}
            {featuredProducts.length > 0 && (
              <div className="mt-10 pt-6 border-t border-black/[0.08]">
                <p className="text-xs font-medium text-[#71717A] mb-3">
                  Featured Highlights
                </p>
                <div className="grid grid-cols-3 gap-3">
                  {featuredProducts.slice(0, 3).map((item, idx) => {
                    const selected = idx === safeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setHeroActiveIndex(idx)}
                        className={`text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                          selected
                            ? 'bg-white border-[#111111] shadow-xs'
                            : 'bg-transparent border-black/[0.08] hover:border-black/20'
                        }`}
                      >
                        <span className="block text-xs font-medium text-[#111111] truncate">
                          {item.name}
                        </span>
                        <span className="block mt-0.5 text-xs text-[#52525B] tabular-nums">
                          {formatPHP(item.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Focal Showcase Media Column */}
          {activeHeroProduct && (
            <div className="lg:col-span-6 flex">
              <div
                onClick={() => onSelectProduct(activeHeroProduct.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProduct(activeHeroProduct.id);
                  }
                }}
                tabIndex={0}
                role="link"
                aria-label={`View ${activeHeroProduct.name} product page`}
                className="group relative w-full bg-[#F3F3F1] border border-black/[0.08] rounded-xl overflow-hidden cursor-pointer aspect-[4/3] lg:aspect-auto lg:h-full min-h-[340px]"
              >
                <ProductImage
                  src={activeHeroProduct.image}
                  alt={activeHeroProduct.name}
                  categoryLabel={activeHeroProduct.categoryLabel}
                  className="transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs text-white/80">
                      {activeHeroProduct.categoryLabel} · {activeHeroProduct.availability}
                    </p>
                    <h2 className="mt-1 text-lg sm:text-xl font-semibold text-white">
                      {activeHeroProduct.name}
                    </h2>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-base font-semibold text-white tabular-nums">
                      {formatPHP(activeHeroProduct.price)}
                    </p>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-white/90 group-hover:text-white mt-0.5">
                      <span>View Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 2. Shop by Category */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 border-t border-black/[0.08]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#71717A]">
              Explore Our Collection
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
              Shop by Category
            </h2>
          </div>
          <p className="text-sm text-[#52525B]">
            Find everyday essentials that match your lifestyle.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORY_CARDS.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => onNavigate('shop', { category: cat.slug })}
              className="group text-left bg-white border border-black/[0.08] rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-12px_rgba(0,0,0,0.12)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              <div className="aspect-[4/3] w-full bg-[#F3F3F1] overflow-hidden">
                <ProductImage
                  src={cat.image}
                  alt={`${cat.title} collection`}
                  categoryLabel={cat.title}
                  className="transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-4 flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-semibold text-[#111111] group-hover:text-[#2563EB] transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-[#71717A] mt-0.5">{cat.subtitle}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#71717A] group-hover:text-[#111111] group-hover:translate-x-0.5 transition-all shrink-0" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 3. Featured Products */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 border-t border-black/[0.08]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#71717A]">
              Our Selection
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
              Featured Products
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111111] hover:text-[#2563EB] transition-colors cursor-pointer self-start sm:self-auto"
          >
            <span>View All Products</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={onSelectProduct}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      </section>

      {/* 4. Why Choose NEXORA */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 border-t border-black/[0.08]">
        <div className="mb-10">
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#71717A]">
            The NEXORA Experience
          </p>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
            Why Choose NEXORA?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          <div className="pt-4 border-t border-black/15">
            <h3 className="text-base font-semibold text-[#111111]">
              01. Quality Products
            </h3>
            <p className="mt-2 text-sm text-[#52525B] leading-relaxed">
              Every item in our catalog is selected for dependable materials, clean everyday ergonomics, and transparent pricing.
            </p>
          </div>

          <div className="pt-4 border-t border-black/15">
            <h3 className="text-base font-semibold text-[#111111]">
              02. Easy Shopping
            </h3>
            <p className="mt-2 text-sm text-[#52525B] leading-relaxed">
              Filter seamlessly across electronics, clothing, footwear, and accessories with instant cart updates and clear checkout totals.
            </p>
          </div>

          <div className="pt-4 border-t border-black/15">
            <h3 className="text-base font-semibold text-[#111111]">
              03. Customer Support
            </h3>
            <p className="mt-2 text-sm text-[#52525B] leading-relaxed">
              Have a question about sizing, specs, or an existing order? Reach our support team directly from our contact desk.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
