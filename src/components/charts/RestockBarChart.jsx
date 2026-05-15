// src/components/charts/RestockBarChart.jsx
// Widget 1: Bar chart showing Top 10 products with lowest stock (Restock Priority).

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  ReferenceLine,
} from 'recharts';
import { AlertTriangle } from 'lucide-react';

const CHART_COLORS = {
  critical: '#EF4444',
  low: '#F59E0B',
  moderate: '#00D4AA',
};

function getBarColor(stockLevel, reorderPoint) {
  if (stockLevel <= 5) return CHART_COLORS.critical;
  if (stockLevel <= reorderPoint) return CHART_COLORS.low;
  return CHART_COLORS.moderate;
}

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;

  return (
    <div className="bg-aura-surface border border-aura-border rounded-lg p-3 shadow-xl text-xs font-body">
      <p className="font-semibold text-aura-text mb-1">{item.fullName}</p>
      <p className="text-aura-muted">{item.sku}</p>
      <p className="text-aura-muted">{item.category}</p>
      <div className="mt-2 flex items-center gap-2">
        <span className="text-aura-muted">Stock:</span>
        <span className="font-bold text-aura-amber">{item.stockLevel} units</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-aura-muted">Reorder at:</span>
        <span className="text-aura-text">{item.reorderPoint} units</span>
      </div>
    </div>
  );
}

export default function RestockBarChart({ data, isLoading }) {
  return (
    <div className="bg-aura-surface border border-aura-border rounded-xl p-5 animate-fade-in">
      <div className="flex items-center gap-2 mb-1">
        <AlertTriangle className="w-4 h-4 text-aura-amber" />
        <h2 className="font-display font-bold text-sm tracking-wide text-aura-text">Restock Priority</h2>
      </div>
      <p className="text-xs text-aura-muted mb-4 font-mono">Top 10 products with critical stock levels</p>

      {isLoading ? (
        <div className="h-64 bg-aura-border/30 rounded-lg animate-pulse" />
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1E2229" vertical={false} />
            <XAxis
              dataKey="name"
              tick={{ fill: '#64748B', fontSize: 10, fontFamily: 'JetBrains Mono' }}
              angle={-45}
              textAnchor="end"
              interval={0}
              height={70}
              axisLine={{ stroke: '#1E2229' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: '#64748B', fontSize: 10, fontFamily: 'JetBrains Mono' }}
              axisLine={false}
              tickLine={false}
              width={35}
              allowDecimals={false}
              tickCount={6}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
            <Bar dataKey="stockLevel" radius={[4, 4, 0, 0]} maxBarSize={32}>
              {data?.map((entry, index) => (
                <Cell key={index} fill={getBarColor(entry.stockLevel, entry.reorderPoint)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}

      {/* Legend */}
      <div className="flex items-center gap-4 mt-2 justify-center">
        {[
          { color: CHART_COLORS.critical, label: 'Critical (≤5)' },
          { color: CHART_COLORS.low, label: 'Low Stock' },
          { color: CHART_COLORS.moderate, label: 'Moderate' },
        ].map(({ color, label }) => (
          <div key={label} className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: color }} />
            <span className="text-[10px] text-aura-muted font-mono">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
