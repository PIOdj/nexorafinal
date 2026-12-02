import type { CartItem } from '../components/CartDrawer';

export type TransportStageIndex = 0 | 1 | 2 | 3 | 4;

export interface TransportStageMeta {
  index: TransportStageIndex;
  label: string;
  location: string;
  detail: string;
  etaText: string;
}

export const TRANSPORT_STAGES: TransportStageMeta[] = [
  {
    index: 0,
    label: 'Order Confirmed',
    location: 'NEXORA Order Desk · Makati',
    detail: 'Order verified and assigned to fulfillment queue.',
    etaText: 'Estimated arrival in 3–4 days',
  },
  {
    index: 1,
    label: 'Packed at Warehouse',
    location: 'Laguna Fulfillment Center',
    detail: 'Items inspected, sealed, and handed to courier dispatch.',
    etaText: 'Estimated arrival in 2–3 days',
  },
  {
    index: 2,
    label: 'In Transit',
    location: 'Metro Manila Sortation Hub',
    detail: 'Parcel cleared central sorting and routed to local hub.',
    etaText: 'Estimated arrival in 1–2 days',
  },
  {
    index: 3,
    label: 'Out for Delivery',
    location: 'Local Courier Van #14',
    detail: 'Rider is en route to your delivery address.',
    etaText: 'Arriving today by 6:00 PM',
  },
  {
    index: 4,
    label: 'Delivered',
    location: 'Destination Address',
    detail: 'Package delivered and signed at recipient address.',
    etaText: 'Delivered',
  },
];

export interface PurchasedOrder {
  orderNumber: string;
  trackingCode: string;
  userId: string;
  userEmail: string;
  customerName: string;
  address: string;
  postalCode: string;
  phone: string;
  paymentMethod: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  stageIndex: TransportStageIndex;
  courierName: string;
}

const ORDERS_STORAGE_KEY = 'nexora_orders_v1';

const SEED_ORDERS: PurchasedOrder[] = [
  {
    orderNumber: 'NX-4821',
    trackingCode: 'TRK-882410',
    userId: 'usr_customer_01',
    userEmail: 'user@nexora.com',
    customerName: 'Alex Rivera',
    address: '42 Katipunan Ave, Quezon City',
    postalCode: '1108',
    phone: '0917 555 0148',
    paymentMethod: 'Cash on Delivery (COD)',
    createdAt: '2026-12-01T09:15:00.000Z',
    items: [
      {
        productId: 'headphones',
        name: 'Wireless Headphones',
        price: 1499,
        image: '/src/assets/images/nexora_headphones_1796217945661.jpg',
        categoryLabel: 'Electronics',
        variant: 'Matte Obsidian',
        quantity: 1,
      },
      {
        productId: 'bag',
        name: 'Everyday Backpack',
        price: 999,
        image: '/src/assets/images/nexora_backpack_1796217945743.jpg',
        categoryLabel: 'Accessories',
        variant: 'Charcoal Matte',
        quantity: 1,
      },
    ],
    subtotal: 2498,
    shippingFee: 0,
    total: 2498,
    stageIndex: 2,
    courierName: 'NEXORA Express Ground',
  },
];

export function loadOrders(): PurchasedOrder[] {
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch {
    // Fallback to seed orders
  }
  return SEED_ORDERS;
}

export function saveOrders(orders: PurchasedOrder[]): void {
  try {
    window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  } catch {
    // Ignore storage quota errors
  }
}
