import { useEffect, useState } from 'react';
import {
  Check,
  LogOut,
  MapPin,
  Navigation,
  Package,
  RotateCcw,
  ShieldCheck,
  Truck,
  User,
} from 'lucide-react';
import type { AuthUser } from '../data/accounts';
import {
  TRANSPORT_STAGES,
  type PurchasedOrder,
  type TransportStageIndex,
} from '../data/orders';
import { formatPHP } from '../data/products';
import type { AppPage } from './Header';
import { ProductImage } from './ProductImage';

interface ProfileDashboardViewProps {
  currentUser: AuthUser;
  orders: PurchasedOrder[];
  onAdvanceTransport: (orderNumber: string) => void;
  onResetTransport: (orderNumber: string) => void;
  onNavigate: (page: AppPage, options?: { productId?: string }) => void;
  onLogout: () => void;
}

const ROUTE_NODES: Array<{ x: number; y: number; shortLabel: string }> = [
  { x: 56, y: 120, shortLabel: 'Desk' },
  { x: 162, y: 74, shortLabel: 'Laguna Hub' },
  { x: 274, y: 112, shortLabel: 'Metro Hub' },
  { x: 382, y: 66, shortLabel: 'Courier Van' },
  { x: 484, y: 98, shortLabel: 'Destination' },
];

function MockTransportLocatorMap({
  stageIndex,
  destinationLabel,
}: {
  stageIndex: TransportStageIndex;
  destinationLabel: string;
}) {
  const activeNode = ROUTE_NODES[stageIndex];

  // Build SVG path through all 5 route waypoints
  const fullPath = ROUTE_NODES.map((pt, idx) =>
    idx === 0 ? `M ${pt.x} ${pt.y}` : `L ${pt.x} ${pt.y}`
  ).join(' ');

  const completedPath = ROUTE_NODES.slice(0, stageIndex + 1)
    .map((pt, idx) => (idx === 0 ? `M ${pt.x} ${pt.y}` : `L ${pt.x} ${pt.y}`))
    .join(' ');

  return (
    <div className="bg-[#FAFAFA] border border-black/[0.08] rounded-xl overflow-hidden">
      <div className="px-4 py-2.5 border-b border-black/[0.06] flex items-center justify-between text-xs text-[#52525B]">
        <span className="inline-flex items-center gap-1.5 font-medium text-[#111111]">
          <Navigation className="w-3.5 h-3.5 text-[#2563EB]" />
          <span>Simulated Transport Locator</span>
        </span>
        <span className="tabular-nums">
          Step {stageIndex + 1} of {TRANSPORT_STAGES.length}
        </span>
      </div>

      <div className="relative w-full aspect-[16/7] min-h-[180px] bg-[#F3F3F1]">
        <svg
          viewBox="0 0 540 185"
          className="w-full h-full"
          role="img"
          aria-label={`Mock transport route map showing parcel at ${TRANSPORT_STAGES[stageIndex].label}`}
        >
          {/* Subtle architectural grid */}
          <defs>
            <pattern
              id="nx-grid"
              width="36"
              height="36"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 36 0 L 0 0 0 36"
                fill="none"
                stroke="#E4E4E7"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="540" height="185" fill="url(#nx-grid)" />

          {/* Planned route dashed line */}
          <path
            d={fullPath}
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="3"
            strokeDasharray="6 6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Completed route solid line */}
          {stageIndex > 0 && (
            <path
              d={completedPath}
              fill="none"
              stroke="#2563EB"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Waypoint nodes */}
          {ROUTE_NODES.map((pt, idx) => {
            const isPassed = idx < stageIndex;
            const isCurrent = idx === stageIndex;
            const label =
              idx === ROUTE_NODES.length - 1 && destinationLabel
                ? destinationLabel
                : pt.shortLabel;

            return (
              <g key={pt.shortLabel}>
                {isCurrent && (
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r="14"
                    fill="#2563EB"
                    fillOpacity="0.16"
                  />
                )}
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isCurrent ? 7 : 5}
                  fill={isCurrent ? '#2563EB' : isPassed ? '#111111' : '#FFFFFF'}
                  stroke={isCurrent ? '#2563EB' : isPassed ? '#111111' : '#94A3B8'}
                  strokeWidth="2"
                />
                <text
                  x={pt.x}
                  y={pt.y > 100 ? pt.y + 22 : pt.y - 14}
                  textAnchor="middle"
                  className="fill-[#3F3F46] text-[10px] font-medium"
                >
                  {label}
                </text>
              </g>
            );
          })}

          {/* Active transport vehicle marker */}
          <g transform={`translate(${activeNode.x - 10}, ${activeNode.y - 26})`}>
            <rect
              width="20"
              height="16"
              rx="4"
              fill="#111111"
            />
            <circle cx="6" cy="16" r="2" fill="#111111" />
            <circle cx="14" cy="16" r="2" fill="#111111" />
          </g>
        </svg>
      </div>
    </div>
  );
}

export function ProfileDashboardView({
  currentUser,
  orders,
  onAdvanceTransport,
  onResetTransport,
  onNavigate,
  onLogout,
}: ProfileDashboardViewProps) {
  const userOrders = orders.filter(
    (order) =>
      order.userId === currentUser.id ||
      order.userEmail.toLowerCase() === currentUser.email.toLowerCase()
  );

  const [selectedOrderNumber, setSelectedOrderNumber] = useState<string>(
    userOrders[0]?.orderNumber ?? ''
  );

  useEffect(() => {
    if (
      userOrders.length > 0 &&
      !userOrders.some((o) => o.orderNumber === selectedOrderNumber)
    ) {
      setSelectedOrderNumber(userOrders[0].orderNumber);
    }
  }, [userOrders, selectedOrderNumber]);

  const selectedOrder =
    userOrders.find((o) => o.orderNumber === selectedOrderNumber) ||
    userOrders[0] ||
    null;

  const totalItemsBought = userOrders.reduce(
    (sum, order) =>
      sum + order.items.reduce((itemSum, item) => itemSum + item.quantity, 0),
    0
  );
  const totalSpent = userOrders.reduce((sum, order) => sum + order.total, 0);

  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 md:py-14">
      {/* Profile Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-black/[0.08]">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-[#F3F3F1] border border-black/[0.08] flex items-center justify-center shrink-0 mt-0.5">
            {currentUser.role === 'admin' ? (
              <ShieldCheck className="w-5 h-5 text-[#2563EB]" />
            ) : (
              <User className="w-5 h-5 text-[#111111]" />
            )}
          </div>
          <div>
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#71717A]">
              {currentUser.role === 'admin' ? 'Administrator Profile' : 'Customer Profile'}
            </p>
            <h1 className="mt-1 text-3xl sm:text-4xl font-bold tracking-tight text-[#111111]">
              {currentUser.name}
            </h1>
            <p className="mt-1 text-sm text-[#52525B]">{currentUser.email}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {currentUser.role === 'admin' && (
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="px-4 py-2.5 text-sm font-semibold text-white bg-[#111111] hover:bg-[#27272A] rounded-lg transition-colors cursor-pointer whitespace-nowrap min-h-[42px]"
            >
              Admin Dashboard
            </button>
          )}

          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="px-4 py-2.5 text-sm font-medium text-[#111111] bg-white border border-black/15 hover:border-black/35 rounded-lg transition-colors cursor-pointer whitespace-nowrap min-h-[42px]"
          >
            Browse Shop
          </button>

          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#52525B] hover:text-[#DC2626] bg-white border border-black/15 hover:border-[#DC2626] rounded-lg transition-colors cursor-pointer whitespace-nowrap min-h-[42px]"
          >
            <LogOut className="w-4 h-4" />
            <span>Log Out</span>
          </button>
        </div>
      </div>

      {/* Summary Metrics */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-black/[0.08] rounded-xl p-5">
          <p className="text-xs text-[#71717A]">Orders Placed</p>
          <p className="mt-1.5 text-2xl font-bold text-[#111111] tabular-nums">
            {userOrders.length}
          </p>
        </div>
        <div className="bg-white border border-black/[0.08] rounded-xl p-5">
          <p className="text-xs text-[#71717A]">Items Purchased</p>
          <p className="mt-1.5 text-2xl font-bold text-[#111111] tabular-nums">
            {totalItemsBought}
          </p>
        </div>
        <div className="bg-white border border-black/[0.08] rounded-xl p-5">
          <p className="text-xs text-[#71717A]">Total Spent</p>
          <p className="mt-1.5 text-2xl font-bold text-[#111111] tabular-nums">
            {formatPHP(totalSpent)}
          </p>
        </div>
      </div>

      {/* Main Content: Orders Bought + Mock Transport Locator */}
      {userOrders.length === 0 || !selectedOrder ? (
        <div className="mt-10 bg-white border border-black/[0.08] rounded-xl p-12 text-center">
          <Package className="w-10 h-10 text-[#A1A1AA] stroke-[1.5] mx-auto" />
          <h2 className="mt-4 text-lg font-semibold text-[#111111]">
            No purchased items yet
          </h2>
          <p className="mt-1.5 text-sm text-[#52525B]">
            Items you purchase from NEXORA will appear here with live transport tracking.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="mt-6 inline-flex items-center px-6 py-3 text-sm font-semibold text-white bg-[#111111] hover:bg-[#27272A] rounded-lg transition-colors cursor-pointer"
          >
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Purchased Orders & Items */}
          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-lg font-semibold text-[#111111]">
              Purchased Items
            </h2>

            {userOrders.map((order) => {
              const isSelected = order.orderNumber === selectedOrder.orderNumber;
              const currentStage = TRANSPORT_STAGES[order.stageIndex];
              const orderDate = new Date(order.createdAt).toLocaleDateString(
                'en-US',
                {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                }
              );

              return (
                <div
                  key={order.orderNumber}
                  onClick={() => setSelectedOrderNumber(order.orderNumber)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedOrderNumber(order.orderNumber);
                    }
                  }}
                  className={`bg-white rounded-xl p-5 border transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#111111] shadow-[0_8px_24px_-12px_rgba(0,0,0,0.14)]'
                      : 'border-black/[0.08] hover:border-black/25'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-black/[0.06]">
                    <div>
                      <p className="text-sm font-semibold text-[#111111] tabular-nums">
                        Order #{order.orderNumber}
                      </p>
                      <p className="text-xs text-[#71717A] mt-0.5">
                        {orderDate} · {order.paymentMethod}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-[#111111] tabular-nums">
                        {formatPHP(order.total)}
                      </p>
                      <p
                        className={`text-xs font-medium mt-0.5 ${
                          order.stageIndex === 4
                            ? 'text-[#15803D]'
                            : 'text-[#2563EB]'
                        }`}
                      >
                        {currentStage.label}
                      </p>
                    </div>
                  </div>

                  {/* Line items inside this order */}
                  <div className="mt-4 space-y-3">
                    {order.items.map((item) => (
                      <div
                        key={`${order.orderNumber}::${item.productId}::${item.variant}`}
                        className="flex items-center gap-3.5"
                      >
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onNavigate('product', { productId: item.productId });
                          }}
                          className="w-16 h-12 rounded-md overflow-hidden bg-[#F3F3F1] border border-black/[0.06] shrink-0 cursor-pointer"
                        >
                          <ProductImage
                            src={item.image}
                            alt={item.name}
                            categoryLabel={item.categoryLabel}
                          />
                        </button>
                        <div className="flex-1 min-w-0">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onNavigate('product', { productId: item.productId });
                            }}
                            className="text-sm font-medium text-[#111111] hover:text-[#2563EB] truncate block text-left cursor-pointer"
                          >
                            {item.name}
                          </button>
                          <p className="text-xs text-[#71717A] tabular-nums">
                            {item.variant} · Qty {item.quantity}
                          </p>
                        </div>
                        <span className="text-sm font-semibold text-[#111111] tabular-nums shrink-0">
                          {formatPHP(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 pt-3 border-t border-black/[0.06] flex items-center justify-between text-xs text-[#52525B]">
                    <span className="inline-flex items-center gap-1.5 truncate">
                      <Truck className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{currentStage.location}</span>
                    </span>
                    <span className="font-medium text-[#111111] shrink-0 ml-2">
                      {isSelected ? 'Tracking Open' : 'Track Order'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Mock Transport Locator */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 bg-white border border-black/[0.08] rounded-xl p-6 sm:p-7 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-black/[0.08]">
              <div>
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#2563EB]">
                  Transport Locator · {selectedOrder.trackingCode}
                </p>
                <h2 className="mt-1 text-xl font-bold text-[#111111]">
                  Order #{selectedOrder.orderNumber}
                </h2>
                <p className="mt-1 text-xs text-[#52525B]">
                  {selectedOrder.courierName} ·{' '}
                  {TRANSPORT_STAGES[selectedOrder.stageIndex].etaText}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {selectedOrder.stageIndex < 4 ? (
                  <button
                    type="button"
                    onClick={() =>
                      onAdvanceTransport(selectedOrder.orderNumber)
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#111111] hover:bg-[#27272A] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Truck className="w-3.5 h-3.5" />
                    <span>Advance Transit</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onResetTransport(selectedOrder.orderNumber)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#111111] bg-[#F4F4F5] hover:bg-[#E4E4E7] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Replay Route</span>
                  </button>
                )}
              </div>
            </div>

            {/* Simulated SVG Route Map */}
            <MockTransportLocatorMap
              stageIndex={selectedOrder.stageIndex}
              destinationLabel={
                selectedOrder.postalCode
                  ? `Postal ${selectedOrder.postalCode}`
                  : 'Destination'
              }
            />

            {/* Destination Summary */}
            <div className="flex items-start gap-3 p-3.5 rounded-lg bg-[#FAFAFA] border border-black/[0.06] text-xs sm:text-sm">
              <MapPin className="w-4 h-4 text-[#111111] shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-[#111111]">
                  Delivering to {selectedOrder.customerName}
                </p>
                <p className="text-[#52525B] mt-0.5">
                  {selectedOrder.address}, {selectedOrder.postalCode} ·{' '}
                  {selectedOrder.phone}
                </p>
              </div>
            </div>

            {/* Step-by-Step Checkpoint Timeline */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#71717A] mb-4">
                Transit Checkpoints
              </h3>
              <ol className="space-y-4">
                {TRANSPORT_STAGES.map((stage) => {
                  const isCompleted = stage.index <= selectedOrder.stageIndex;
                  const isCurrent = stage.index === selectedOrder.stageIndex;

                  return (
                    <li key={stage.index} className="flex items-start gap-3.5">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-xs font-semibold ${
                          isCurrent
                            ? 'bg-[#2563EB] text-white'
                            : isCompleted
                              ? 'bg-[#111111] text-white'
                              : 'bg-[#F4F4F5] text-[#71717A] border border-black/10'
                        }`}
                      >
                        {isCompleted ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <span>{stage.index + 1}</span>
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <p
                            className={`text-sm font-semibold ${
                              isCompleted ? 'text-[#111111]' : 'text-[#71717A]'
                            }`}
                          >
                            {stage.label}
                          </p>
                          <span className="text-xs text-[#71717A] truncate">
                            {stage.location}
                          </span>
                        </div>
                        <p className="text-xs text-[#52525B] mt-0.5">
                          {stage.detail}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
