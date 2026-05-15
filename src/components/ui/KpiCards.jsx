// src/components/ui/KpiCards.jsx
// Five executive KPI cards — each with a distinct color theme.

import { Package, DollarSign, AlertTriangle, TrendingDown, ShieldCheck } from 'lucide-react';
import { formatCompactCurrency, formatNumber } from '../../utils/formatters';

const CARD_CONFIG = [
  {
    key: 'totalSKUs',
    label: 'Total SKUs',
    icon: Package,
    color: 'text-violet-400',
    bgColor: 'bg-violet-400/10',
    borderColor: 'border-violet-400/30',
    formatter: (v) => formatNumber(v),
    subtitle: 'Active product lines',
  },
  {
    key: 'totalInventoryValue',
    label: 'Total Inventory Value',
    icon: DollarSign,
    color: 'text-blue-400',
    bgColor: 'bg-blue-400/10',
    borderColor: 'border-blue-400/30',
    formatter: (v) => formatCompactCurrency(v),
    subtitle: 'Across all warehouses',
  },
  {
    key: 'healthyStockItems',
    label: 'Healthy Stock',
    icon: ShieldCheck,
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-600/10',
    borderColor: 'border-emerald-600/40',
    formatter: (v) => formatNumber(v),
    subtitle: 'Above reorder threshold',
  },
  {
    key: 'lowStockItems',
    label: 'Low Stock Alert',
    icon: TrendingDown,
    color: 'text-aura-amber',
    bgColor: 'bg-aura-amber/10',
    borderColor: 'border-aura-amber/30',
    formatter: (v) => formatNumber(v),
    subtitle: 'Below reorder threshold',
  },
  {
    key: 'outOfStockItems',
    label: 'Out of Stock',
    icon: AlertTriangle,
    color: 'text-aura-red',
    bgColor: 'bg-aura-red/10',
    borderColor: 'border-aura-red/30',
    formatter: (v) => formatNumber(v),
    subtitle: 'Require immediate action',
  },
];

function KpiCard({ config, value, isLoading }) {
  const { label, icon: Icon, color, bgColor, borderColor, formatter, subtitle } = config;

  return (
    <div className={`relative bg-aura-surface rounded-xl border ${borderColor} p-5 animate-fade-in overflow-hidden group hover:border-opacity-60 transition-all duration-300`}>
      {/* Background glow */}
      <div className={`absolute top-0 right-0 w-32 h-32 ${bgColor} rounded-full blur-3xl opacity-30 -translate-y-1/2 translate-x-1/2 group-hover:opacity-50 transition-opacity`} />

      <div className="relative flex items-start justify-between">
        <div className="flex-1">
          <p className="text-xs font-mono text-aura-muted uppercase tracking-widest mb-3">{label}</p>
          {isLoading ? (
            <div className="h-9 w-32 bg-aura-border rounded-lg animate-pulse" />
          ) : (
            <p className={`text-3xl font-mono font-bold ${color} leading-none`}>
              {formatter(value ?? 0)}
            </p>
          )}
          <p className="mt-2 text-xs text-aura-muted">{subtitle}</p>
        </div>
        <div className={`flex-shrink-0 w-10 h-10 ${bgColor} rounded-lg flex items-center justify-center`}>
          <Icon className={`w-5 h-5 ${color}`} />
        </div>
      </div>
    </div>
  );
}

export default function KpiCards({ kpis, isLoading }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
      {CARD_CONFIG.map((config) => (
        <KpiCard
          key={config.key}
          config={config}
          value={kpis?.[config.key]}
          isLoading={isLoading}
        />
      ))}
    </div>
  );
}
