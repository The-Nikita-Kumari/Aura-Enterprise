// src/components/ui/FilterBar.jsx
// Advanced filtering controls: global search (debounced), category dropdown,
// stock level slider, and price range inputs.

import { Search, SlidersHorizontal, X, Download } from 'lucide-react';
import { CATEGORIES } from '../../data/mockInventory';

export default function FilterBar({ filters, onFilterChange, onReset, onExport, isLoading }) {
  const hasActiveFilters =
    filters.search ||
    filters.category !== 'all' ||
    filters.maxStock !== '' ||
    filters.minPrice !== '' ||
    filters.maxPrice !== '';

  return (
    <div className="bg-aura-surface border border-aura-border rounded-xl p-4 space-y-3 animate-fade-in">
      <div className="flex items-center gap-2 mb-3">
        <SlidersHorizontal className="w-4 h-4 text-aura-accent" />
        <h3 className="text-xs font-mono font-semibold text-aura-muted uppercase tracking-widest">Filters & Search</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
        {/* Omnisearch */}
        <div className="xl:col-span-2 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-aura-muted" />
          <input
            type="text"
            placeholder="Search SKU, product name, supplier..."
            value={filters.search}
            onChange={(e) => onFilterChange('search', e.target.value)}
            className="w-full bg-aura-bg border border-aura-border rounded-lg pl-9 pr-4 py-2.5 text-sm text-aura-text placeholder:text-aura-muted/60 focus:outline-none focus:border-aura-accent/60 focus:ring-1 focus:ring-aura-accent/30 transition-all font-mono"
          />
          {filters.search && (
            <button
              onClick={() => onFilterChange('search', '')}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded hover:bg-aura-border transition-colors"
            >
              <X className="w-3 h-3 text-aura-muted" />
            </button>
          )}
        </div>

        {/* Category Dropdown */}
        <div>
          <select
            value={filters.category}
            onChange={(e) => onFilterChange('category', e.target.value)}
            className="w-full bg-aura-bg border border-aura-border rounded-lg px-3 py-2.5 text-sm text-aura-text focus:outline-none focus:border-aura-accent/60 focus:ring-1 focus:ring-aura-accent/30 transition-all font-mono cursor-pointer appearance-none"
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Stock Level Slider */}
        <div className="bg-aura-bg border border-aura-border rounded-lg px-3 py-2 flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-aura-muted uppercase tracking-widest">Stock ≤</span>
            <span className="text-xs font-mono font-bold text-aura-accent">
              {filters.maxStock === '' ? 'All' : `${filters.maxStock} units`}
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="500"
            step="5"
            value={filters.maxStock === '' ? 500 : filters.maxStock}
            onChange={(e) => {
              const val = Number(e.target.value);
              onFilterChange('maxStock', val >= 500 ? '' : String(val));
            }}
            className="w-full h-1.5 rounded-full appearance-none cursor-pointer accent-aura-accent bg-aura-border"
          />
          <div className="flex justify-between text-[9px] font-mono text-aura-muted/50">
            <span>0</span>
            <span>250</span>
            <span>500+</span>
          </div>
        </div>
      </div>

      {/* Price Range Row */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <div className="flex items-center gap-2 flex-1">
          <span className="text-xs text-aura-muted font-mono whitespace-nowrap">Price $</span>
          <input
            type="number"
            placeholder="Min"
            value={filters.minPrice}
            onChange={(e) => onFilterChange('minPrice', e.target.value)}
            min="0"
            className="w-full bg-aura-bg border border-aura-border rounded-lg px-3 py-2 text-sm text-aura-text placeholder:text-aura-muted/60 focus:outline-none focus:border-aura-accent/60 focus:ring-1 focus:ring-aura-accent/30 transition-all font-mono"
          />
          <span className="text-xs text-aura-muted">—</span>
          <input
            type="number"
            placeholder="Max"
            value={filters.maxPrice}
            onChange={(e) => onFilterChange('maxPrice', e.target.value)}
            min="0"
            className="w-full bg-aura-bg border border-aura-border rounded-lg px-3 py-2 text-sm text-aura-text placeholder:text-aura-muted/60 focus:outline-none focus:border-aura-accent/60 focus:ring-1 focus:ring-aura-accent/30 transition-all font-mono"
          />
        </div>

        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <button
              onClick={onReset}
              className="flex items-center gap-1.5 px-3 py-2 text-xs text-aura-muted hover:text-aura-text border border-aura-border rounded-lg hover:border-aura-muted transition-all"
            >
              <X className="w-3 h-3" />
              Reset
            </button>
          )}
          <button
            onClick={onExport}
            disabled={isLoading}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-aura-bg bg-aura-accent hover:bg-aura-accentDim rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
        </div>
      </div>
    </div>
  );
}
