// src/pages/inventory.jsx
// Inventory Grid — Option C layout:
// The page header has a search bar + "Filters" button always visible.
// Clicking "Filters" slides open a panel from the right edge with all
// advanced controls (category, stock slider, price range). The table
// always gets full width; the drawer overlays it without pushing content.

import { useState } from 'react';
import Head from 'next/head';
import { Search, SlidersHorizontal, X, Download, ChevronRight } from 'lucide-react';
import { useInventory } from '../hooks/useInventory';
import InventoryTable from '../components/ui/InventoryTable';
import Pagination from '../components/ui/Pagination';
import { CATEGORIES } from '../data/mockInventory';

// ── Slide-out filter drawer ───────────────────────────────────────────────────

function FilterDrawer({ isOpen, onClose, filters, onFilterChange, onReset }) {
  const hasActiveFilters =
    filters.category !== 'all' ||
    filters.maxStock !== '' ||
    filters.minPrice !== '' ||
    filters.maxPrice !== '';

  return (
    <>
      {/* Backdrop — clicking it closes the drawer */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Drawer panel */}
      <div
        className={`
          fixed top-0 right-0 z-40 h-full w-80 bg-aura-surface border-l border-aura-border
          flex flex-col shadow-2xl
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-aura-border">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-aura-accent" />
            <h2 className="font-display font-bold text-sm text-aura-text">Filters</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-aura-border transition-colors"
          >
            <X className="w-4 h-4 text-aura-muted" />
          </button>
        </div>

        {/* Drawer body — scrollable if content grows */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">

          {/* Category */}
          <div className="space-y-2">
            <label className="text-[10px] font-mono font-semibold text-aura-muted uppercase tracking-widest">
              Category
            </label>
            <select
              value={filters.category}
              onChange={(e) => onFilterChange('category', e.target.value)}
              className="w-full bg-aura-bg border border-aura-border rounded-lg px-3 py-2.5 text-sm text-aura-text focus:outline-none focus:border-aura-accent/60 focus:ring-1 focus:ring-aura-accent/20 transition-all font-mono cursor-pointer"
            >
              <option value="all">All Categories</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Stock level slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-mono font-semibold text-aura-muted uppercase tracking-widest">
                Max Stock Level
              </label>
              <span className="text-xs font-mono font-bold text-aura-accent">
                {filters.maxStock === '' ? 'All' : `≤ ${filters.maxStock} units`}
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
            <div className="flex justify-between text-[9px] font-mono text-aura-muted/40">
              <span>0</span><span>250</span><span>500+</span>
            </div>
          </div>

          {/* Price range */}
          <div className="space-y-2">
            <label className="text-[10px] font-mono font-semibold text-aura-muted uppercase tracking-widest">
              Price Range ($)
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                placeholder="Min"
                value={filters.minPrice}
                onChange={(e) => onFilterChange('minPrice', e.target.value)}
                min="0"
                className="w-full bg-aura-bg border border-aura-border rounded-lg px-3 py-2.5 text-sm text-aura-text placeholder:text-aura-muted/40 focus:outline-none focus:border-aura-accent/60 transition-all font-mono"
              />
              <span className="text-aura-muted text-sm flex-shrink-0">—</span>
              <input
                type="number"
                placeholder="Max"
                value={filters.maxPrice}
                onChange={(e) => onFilterChange('maxPrice', e.target.value)}
                min="0"
                className="w-full bg-aura-bg border border-aura-border rounded-lg px-3 py-2.5 text-sm text-aura-text placeholder:text-aura-muted/40 focus:outline-none focus:border-aura-accent/60 transition-all font-mono"
              />
            </div>
          </div>
        </div>

        {/* Drawer footer — reset button */}
        <div className="px-5 py-4 border-t border-aura-border">
          <button
            onClick={() => { onReset(); onClose(); }}
            disabled={!hasActiveFilters}
            className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-semibold text-aura-muted border border-aura-border rounded-lg hover:text-aura-text hover:border-aura-muted transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <X className="w-3.5 h-3.5" />
            Clear All Filters
          </button>
        </div>
      </div>
    </>
  );
}

// ── Page header toolbar ───────────────────────────────────────────────────────

function PageToolbar({ filters, onFilterChange, onExport, onOpenDrawer, isLoading, pagination }) {
  const activeFilterCount = [
    filters.category !== 'all',
    filters.maxStock !== '',
    filters.minPrice !== '',
    filters.maxPrice !== '',
  ].filter(Boolean).length;

  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">

      {/* Left: title + record count */}
      <div>
        <p className="text-xs font-mono text-aura-accent uppercase tracking-widest mb-1">Enterprise Data Grid</p>
        <h1 className="text-2xl font-display font-bold text-aura-text">Inventory Management</h1>
        <p className="text-sm text-aura-muted mt-0.5">
          {isLoading ? (
            <span className="inline-block w-32 h-4 bg-aura-border rounded animate-pulse" />
          ) : pagination ? (
            <>
              <span className="text-aura-accent font-semibold font-mono">{pagination.totalItems.toLocaleString()}</span> records · Page{' '}
              <span className="font-mono">{pagination.page}</span> of <span className="font-mono">{pagination.totalPages.toLocaleString()}</span>
            </>
          ) : null}
        </p>
      </div>

      {/* Right: search bar + filter button + export */}
      <div className="flex items-center gap-2">

        {/* Omnisearch */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-aura-muted" />
          <input
            type="text"
            placeholder="Search name, SKU, supplier…"
            value={filters.search}
            onChange={(e) => onFilterChange('search', e.target.value)}
            className="w-64 bg-aura-surface border border-aura-border rounded-lg pl-8 pr-8 py-2 text-sm text-aura-text placeholder:text-aura-muted/50 focus:outline-none focus:border-aura-accent/60 focus:ring-1 focus:ring-aura-accent/20 transition-all font-mono"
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

        {/* Filters button — shows a count badge when filters are active */}
        <button
          onClick={onOpenDrawer}
          className={`
            relative flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-all
            ${activeFilterCount > 0
              ? 'bg-aura-accent/10 border-aura-accent/40 text-aura-accent'
              : 'bg-aura-surface border-aura-border text-aura-muted hover:text-aura-text hover:border-aura-muted'
            }
          `}
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          Filters
          {activeFilterCount > 0 && (
            <span className="flex items-center justify-center w-4 h-4 rounded-full bg-aura-accent text-aura-bg text-[9px] font-bold">
              {activeFilterCount}
            </span>
          )}
          <ChevronRight className="w-3 h-3 opacity-50" />
        </button>

        {/* Export CSV */}
        <button
          onClick={onExport}
          disabled={isLoading}
          className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-aura-bg bg-aura-accent hover:bg-aura-accentDim rounded-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
        >
          <Download className="w-3.5 h-3.5" />
          Export CSV
        </button>
      </div>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function InventoryPage() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const {
    inventoryData,
    pagination,
    isLoading,
    error,
    filters,
    sort,
    updateFilter,
    resetFilters,
    handleSort,
    goToPage,
    exportToCSV,
  } = useInventory();

  return (
    <>
      <Head>
        <title>Inventory Grid | Aura Engine</title>
      </Head>

      <div className="p-6 max-w-screen-2xl mx-auto space-y-4 animate-slide-up">

        <PageToolbar
          filters={filters}
          onFilterChange={updateFilter}
          onExport={exportToCSV}
          onOpenDrawer={() => setIsDrawerOpen(true)}
          isLoading={isLoading}
          pagination={pagination}
        />

        {error && (
          <div className="bg-aura-red/10 border border-aura-red/30 rounded-xl p-4 text-aura-red text-sm font-mono">
            Failed to load inventory: {error}
          </div>
        )}

        <InventoryTable
          data={inventoryData}
          sort={sort}
          onSort={handleSort}
          isLoading={isLoading}
        />

        <Pagination pagination={pagination} onPageChange={goToPage} />
      </div>

      {/* Slide-out filter drawer — rendered outside the scrolling content */}
      <FilterDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        filters={filters}
        onFilterChange={updateFilter}
        onReset={resetFilters}
      />
    </>
  );
}

