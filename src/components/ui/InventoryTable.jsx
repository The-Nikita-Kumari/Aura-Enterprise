// src/components/ui/InventoryTable.jsx
// Pure enterprise data grid: sticky headers, sortable columns, stock status badges.
// Filters are handled externally via the slide-out drawer (Option C).

import { ArrowUpDown, ArrowUp, ArrowDown, Loader2 } from 'lucide-react';
import { formatCurrency, getStockStatus, getStockStatusClasses } from '../../utils/formatters';

const COLUMNS = [
  { key: 'sku',         label: 'SKU',          sortable: true,  className: 'w-36' },
  { key: 'name',        label: 'Product Name', sortable: true,  className: 'min-w-48' },
  { key: 'category',    label: 'Category',     sortable: true,  className: 'w-36' },
  { key: 'price',       label: 'Unit Price',   sortable: true,  className: 'w-28 text-right' },
  { key: 'stockLevel',  label: 'Stock',        sortable: true,  className: 'w-28 text-center' },
  { key: 'totalValue',  label: 'Total Value',  sortable: true,  className: 'w-32 text-right' },
  { key: 'warehouse',   label: 'Warehouse',    sortable: false, className: 'w-32' },
  { key: 'supplier',    label: 'Supplier',     sortable: false, className: 'min-w-36' },
  { key: 'lastUpdated', label: 'Updated',      sortable: true,  className: 'w-28' },
];

function SortIcon({ field, sort }) {
  if (sort.field !== field) return <ArrowUpDown className="w-3 h-3 text-aura-muted/50" />;
  return sort.direction === 'asc'
    ? <ArrowUp className="w-3 h-3 text-aura-accent" />
    : <ArrowDown className="w-3 h-3 text-aura-accent" />;
}

function StockBadge({ stockLevel, reorderPoint }) {
  const status = getStockStatus(stockLevel, reorderPoint);
  const classes = getStockStatusClasses(status);
  const label = status === 'critical' ? 'OUT' : stockLevel;
  return (
    <span className={`inline-flex items-center justify-center px-2 py-0.5 rounded-md text-xs font-mono font-bold ${classes}`}>
      {label}
    </span>
  );
}

function TableRow({ item }) {
  return (
    <tr className="border-b border-aura-border/50 hover:bg-aura-border/20 transition-colors group">
      <td className="px-4 py-3 text-xs font-mono text-aura-muted group-hover:text-aura-accent transition-colors">
        {item.sku}
      </td>
      <td className="px-4 py-3">
        <p className="text-sm font-medium text-aura-text">{item.name}</p>
      </td>
      <td className="px-4 py-3">
        <span className="text-xs text-aura-muted bg-aura-border/50 rounded-md px-2 py-0.5 font-mono">
          {item.category}
        </span>
      </td>
      <td className="px-4 py-3 text-right text-sm font-mono text-aura-text">
        {formatCurrency(item.price)}
      </td>
      <td className="px-4 py-3 text-center">
        <StockBadge stockLevel={item.stockLevel} reorderPoint={item.reorderPoint} />
      </td>
      <td className="px-4 py-3 text-right text-sm font-mono text-aura-accent">
        {formatCurrency(item.totalValue)}
      </td>
      <td className="px-4 py-3 text-xs text-aura-muted font-mono">{item.warehouse}</td>
      <td className="px-4 py-3 text-xs text-aura-muted">{item.supplier}</td>
      <td className="px-4 py-3 text-xs text-aura-muted font-mono">{item.lastUpdated}</td>
    </tr>
  );
}

export default function InventoryTable({ data, sort, onSort, isLoading }) {
  return (
    <div className="relative animate-fade-in">
      <div className="bg-aura-surface border border-aura-border rounded-xl overflow-x-auto overflow-y-auto max-h-[620px]">
        <table className="w-full border-collapse">
          <thead className="sticky top-0 z-10">
            <tr className="bg-aura-surface border-b border-aura-border">
              {COLUMNS.map((col) => (
                <th
                  key={col.key}
                  className={`px-4 py-3 text-left text-[10px] font-mono font-semibold text-aura-muted uppercase tracking-widest ${col.className} ${col.sortable ? 'cursor-pointer hover:text-aura-text select-none' : ''}`}
                  onClick={col.sortable ? () => onSort(col.key) : undefined}
                >
                  <span className={`flex items-center gap-1.5 ${col.className?.includes('text-right') ? 'justify-end' : ''} ${col.className?.includes('text-center') ? 'justify-center' : ''}`}>
                    {col.label}
                    {col.sortable && <SortIcon field={col.key} sort={sort} />}
                  </span>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {isLoading ? (
              Array.from({ length: 10 }).map((_, i) => (
                <tr key={i} className="border-b border-aura-border/50">
                  {COLUMNS.map((col) => (
                    <td key={col.key} className="px-4 py-3">
                      <div className="h-4 bg-aura-border/50 rounded animate-pulse" style={{ width: `${60 + Math.random() * 40}%` }} />
                    </td>
                  ))}
                </tr>
              ))
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={COLUMNS.length} className="py-16 text-center text-aura-muted text-sm font-mono">
                  No items match the current filters.
                </td>
              </tr>
            ) : (
              data.map((item) => <TableRow key={item.id} item={item} />)
            )}
          </tbody>
        </table>
      </div>

      {isLoading && (
        <div className="absolute inset-0 bg-aura-bg/30 flex items-center justify-center backdrop-blur-sm rounded-xl">
          <div className="flex items-center gap-2 text-aura-accent text-sm font-mono">
            <Loader2 className="w-4 h-4 animate-spin" />
            Fetching records…
          </div>
        </div>
      )}
    </div>
  );
}

