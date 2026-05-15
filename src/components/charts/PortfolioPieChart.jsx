// src/components/charts/PortfolioPieChart.jsx
// Widget 2: Pie chart showing total inventory valuation distribution by category.

import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { PieChart as PieChartIcon } from 'lucide-react';
import { formatCompactCurrency } from '../../utils/formatters';

const PALETTE = [
  '#00D4AA', '#F59E0B', '#6366F1', '#EF4444', '#10B981',
  '#F97316', '#8B5CF6', '#EC4899', '#14B8A6', '#84CC16',
];

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;

  return (
    <div className="bg-aura-surface border border-aura-border rounded-lg p-3 shadow-xl text-xs font-body">
      <p className="font-semibold text-aura-text mb-1">{item.name}</p>
      <div className="flex items-center gap-2">
        <span className="text-aura-muted">Value:</span>
        <span className="font-bold text-aura-accent">{formatCompactCurrency(item.value)}</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-aura-muted">Share:</span>
        <span className="text-aura-text">{item.percentage}%</span>
      </div>
    </div>
  );
}

function CustomLegend({ payload }) {
  if (!payload?.length) return null;
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 mt-3 px-2">
      {payload.map((entry, index) => (
        <div key={index} className="flex items-center gap-1.5 min-w-0">
          <span className="flex-shrink-0 w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-[10px] text-aura-muted font-mono truncate">{entry.value}</span>
        </div>
      ))}
    </div>
  );
}

export default function PortfolioPieChart({ data, isLoading }) {
  return (
    <div className="bg-aura-surface border border-aura-border rounded-xl p-5 animate-fade-in">
      <div className="flex items-center gap-2 mb-1">
        <PieChartIcon className="w-4 h-4 text-indigo-400" />
        <h2 className="font-display font-bold text-sm tracking-wide text-aura-text">Portfolio Distribution</h2>
      </div>
      <p className="text-xs text-aura-muted mb-4 font-mono">Inventory valuation by category</p>

      {isLoading ? (
        <div className="h-72 bg-aura-border/30 rounded-lg animate-pulse" />
      ) : (
        <ResponsiveContainer width="100%" height={340}>
          <PieChart margin={{ top: 10, right: 0, bottom: 0, left: 0 }}>
            <Pie
              data={data}
              cx="50%"
              cy="44%"
              innerRadius={60}
              outerRadius={95}
              paddingAngle={2}
              dataKey="value"
            >
              {data?.map((_, index) => (
                <Cell
                  key={index}
                  fill={PALETTE[index % PALETTE.length]}
                  stroke="transparent"
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend content={<CustomLegend />} />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
