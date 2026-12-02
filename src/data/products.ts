export type CategorySlug = 'all' | 'electronics' | 'clothing' | 'footwear' | 'accessories';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Exclude<CategorySlug, 'all'>;
  categoryLabel: string;
  shortDescription: string;
  description: string;
  image: string;
  availability: 'In Stock' | 'Low Stock';
  featured?: boolean;
  variantLabel: string;
  variants: string[];
  specs: Array<{ label: string; value: string }>;
}

export const PRODUCTS: Product[] = [
  {
    id: 'headphones',
    name: 'Wireless Headphones',
    price: 1499,
    category: 'electronics',
    categoryLabel: 'Electronics',
    shortDescription: 'Active noise isolation with balanced studio acoustics and 36-hour battery life.',
    description:
      'Engineered for uninterrupted focus, our Wireless Headphones pair custom 40mm acoustic drivers with breathable memory-foam ear cushions and a lightweight brushed aluminum headband. Enjoy crisp voice clarity on calls and seamless Bluetooth 5.3 multipoint pairing across your laptop and phone.',
    image: '/src/assets/images/nexora_headphones_1796217945661.jpg',
    availability: 'In Stock',
    featured: true,
    variantLabel: 'Finish',
    variants: ['Matte Obsidian', 'Brushed Silver'],
    specs: [
      { label: 'Driver Unit', value: '40 mm Dynamic' },
      { label: 'Battery Life', value: 'Up to 36 Hours' },
      { label: 'Connectivity', value: 'Bluetooth 5.3 & USB-C' },
      { label: 'Weight', value: '245 g' },
    ],
  },
  {
    id: 'watch',
    name: 'Smart Watch',
    price: 2299,
    category: 'electronics',
    categoryLabel: 'Electronics',
    shortDescription: 'Titanium-framed AMOLED timepiece with daily activity, heart rate, and sleep tracking.',
    description:
      'Designed to move effortlessly from morning training to evening meetings, the NEXORA Smart Watch features an always-on high-contrast AMOLED display framed in matte titanium alloy. Track steps, resting heart rate, and notification summaries with up to 10 days of battery endurance.',
    image: '/src/assets/images/nexora_smartwatch_1796217945576.jpg',
    availability: 'In Stock',
    featured: true,
    variantLabel: 'Strap Finish',
    variants: ['Charcoal Fluoroelastomer', 'Slate Titanium'],
    specs: [
      { label: 'Display', value: '1.43" AMOLED' },
      { label: 'Water Resistance', value: '5 ATM' },
      { label: 'Battery Endurance', value: '10 Days Typical' },
      { label: 'Sensors', value: 'Optical HR, Accelerometer' },
    ],
  },
  {
    id: 'sneakers',
    name: 'Casual Sneakers',
    price: 1899,
    category: 'footwear',
    categoryLabel: 'Footwear',
    shortDescription: 'Full-grain matte leather low-tops with cushioned anatomical insoles for daily wear.',
    description:
      'Built on a clean, low-profile cupsole silhouette, our Casual Sneakers combine supple off-white leather uppers with slate heel tabs and a dual-density cushioned footbed. Breathable perforated side panels keep you comfortable across long city commutes.',
    image: '/src/assets/images/nexora_sneakers_1796217944942.jpg',
    availability: 'In Stock',
    featured: true,
    variantLabel: 'Size',
    variants: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11'],
    specs: [
      { label: 'Upper Material', value: 'Full-Grain Leather' },
      { label: 'Outsole', value: 'High-Abrasion Rubber' },
      { label: 'Insole', value: 'Removable Molded EVA' },
      { label: 'Fit Profile', value: 'True to Size' },
    ],
  },
  {
    id: 'shirt',
    name: 'Casual Shirt',
    price: 599,
    category: 'clothing',
    categoryLabel: 'Clothing',
    shortDescription: 'Tailored heavyweight organic cotton weave with breathable all-day structure.',
    description:
      'Woven from 100% combed organic cotton, the Casual Shirt delivers crisp structure without stiffness. Pre-washed for immediate softness, it features matte tonal buttons, a reinforced chest pocket, and a clean curved hem suited for wearing tucked or untucked.',
    image: '/src/assets/images/nexora_shirt_1796217945502.jpg',
    availability: 'In Stock',
    featured: false,
    variantLabel: 'Size',
    variants: ['S', 'M', 'L', 'XL'],
    specs: [
      { label: 'Fabric', value: '100% Organic Cotton (210 GSM)' },
      { label: 'Collar', value: 'Structured Point Collar' },
      { label: 'Fit', value: 'Relaxed Tailored' },
      { label: 'Care', value: 'Machine Wash Cold' },
    ],
  },
  {
    id: 'bag',
    name: 'Everyday Backpack',
    price: 999,
    category: 'accessories',
    categoryLabel: 'Accessories',
    shortDescription: 'Weather-resistant 20L commuter pack with padded 16-inch laptop compartment.',
    description:
      'Streamlined for daily transit and weekend travel, the Everyday Backpack is crafted from abrasion- and water-resistant ballistic nylon. Inside, a suspended fleece-lined sleeve secures laptops up to 16 inches alongside dedicated quick-access pockets for chargers and notebooks.',
    image: '/src/assets/images/nexora_backpack_1796217945743.jpg',
    availability: 'In Stock',
    featured: false,
    variantLabel: 'Colorway',
    variants: ['Charcoal Matte', 'Deep Slate'],
    specs: [
      { label: 'Capacity', value: '20 Liters' },
      { label: 'Laptop Sleeve', value: 'Up to 16" Padded' },
      { label: 'Shell Material', value: '840D Water-Resistant Nylon' },
      { label: 'Dimensions', value: '45 × 30 × 15 cm' },
    ],
  },
  {
    id: 'hoodie',
    name: 'Classic Hoodie',
    price: 1299,
    category: 'clothing',
    categoryLabel: 'Clothing',
    shortDescription: 'Heavyweight 420 GSM French terry pullover with double-lined hood and rib-knit cuffs.',
    description:
      'Cut for a balanced, boxy drape, our Classic Hoodie is knitted from 420 GSM loopback French terry cotton. Finished with a double-layered hood, metal-tipped tonal drawstrings, and a reinforced kangaroo pocket built to hold its shape season after season.',
    image: '/src/assets/images/nexora_hoodie_1796217946272.jpg',
    availability: 'In Stock',
    featured: false,
    variantLabel: 'Size',
    variants: ['S', 'M', 'L', 'XL'],
    specs: [
      { label: 'Fabric Weight', value: '420 GSM French Terry' },
      { label: 'Composition', value: '85% Cotton, 15% Recycled Poly' },
      { label: 'Cuffs & Hem', value: 'Heavyweight 2×2 Rib Knit' },
      { label: 'Fit', value: 'Relaxed Everyday Fit' },
    ],
  },
];

export const CATEGORY_OPTIONS: Array<{
  slug: CategorySlug;
  label: string;
  description: string;
}> = [
  {
    slug: 'all',
    label: 'All',
    description: 'Every curated essential in the NEXORA catalog.',
  },
  {
    slug: 'electronics',
    label: 'Electronics',
    description: 'Precision audio hardware and everyday smart wearables.',
  },
  {
    slug: 'clothing',
    label: 'Clothing',
    description: 'Heavyweight cotton staples and structured layers.',
  },
  {
    slug: 'footwear',
    label: 'Footwear',
    description: 'Clean leather silhouettes crafted for daily comfort.',
  },
  {
    slug: 'accessories',
    label: 'Accessories',
    description: 'Weather-resistant packs and carry essentials.',
  },
];

export function normalizeCategorySlug(raw: string | null | undefined): CategorySlug {
  if (!raw) return 'all';
  const cleaned = raw.trim().toLowerCase();
  // Fixes the original mismatch where index.html linked to ?category=shoes while shop.html used footwear
  if (cleaned === 'shoes' || cleaned === 'footwear') return 'footwear';
  if (cleaned === 'electronics') return 'electronics';
  if (cleaned === 'clothing') return 'clothing';
  if (cleaned === 'accessories') return 'accessories';
  return 'all';
}

export function getProductById(id: string | null | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((p) => p.id.toLowerCase() === id.trim().toLowerCase());
}

export function formatPHP(amount: number): string {
  return `₱${amount.toLocaleString('en-PH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
