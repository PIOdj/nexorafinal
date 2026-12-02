import { ArrowRight, Plus } from 'lucide-react';
import { formatPHP, type Product } from '../data/products';
import { ProductImage } from './ProductImage';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (productId: string) => void;
  onQuickAdd: (product: Product) => void;
}

export function ProductCard({
  product,
  onSelectProduct,
  onQuickAdd,
}: ProductCardProps) {
  return (
    <article
      onClick={() => onSelectProduct(product.id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelectProduct(product.id);
        }
      }}
      tabIndex={0}
      role="link"
      aria-label={`View details for ${product.name}`}
      className="group bg-white border border-black/[0.08] rounded-xl overflow-hidden cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-12px_rgba(0,0,0,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] flex flex-col"
    >
      {/* Studio product image (4:3 uniform aspect ratio) */}
      <div className="relative aspect-[4/3] w-full bg-[#F3F3F1] overflow-hidden">
        <ProductImage
          src={product.image}
          alt={product.name}
          categoryLabel={product.categoryLabel}
          className="transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      {/* Product metadata & action */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#71717A] tracking-wide">
            <span className="uppercase font-medium">{product.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{product.availability}</span>
          </div>

          <h3 className="mt-1.5 text-base font-semibold text-[#111111] group-hover:text-[#2563EB] transition-colors">
            {product.name}
          </h3>

          <p className="mt-1 text-sm text-[#52525B] line-clamp-2">
            {product.shortDescription}
          </p>
        </div>

        <div className="pt-3 border-t border-black/[0.06] flex items-center justify-between gap-3">
          <span className="text-[15px] font-semibold text-[#111111] tabular-nums">
            {formatPHP(product.price)}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onQuickAdd(product);
              }}
              aria-label={`Quick add ${product.name} to cart`}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#111111] bg-[#F4F4F5] hover:bg-[#111111] hover:text-white rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[34px]"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#52525B] group-hover:text-[#111111] whitespace-nowrap shrink-0">
              <span>Details</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
