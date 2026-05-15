// src/components/ui/Pagination.jsx
// Server-side pagination controls with smart page range display.

import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { formatNumber } from '../../utils/formatters';

function getPageRange(currentPage, totalPages) {
  const delta = 2;
  const range = [];
  const left = Math.max(2, currentPage - delta);
  const right = Math.min(totalPages - 1, currentPage + delta);

  range.push(1);
  if (left > 2) range.push('...');
  for (let i = left; i <= right; i++) range.push(i);
  if (right < totalPages - 1) range.push('...');
  if (totalPages > 1) range.push(totalPages);

  return range;
}

export default function Pagination({ pagination, onPageChange }) {
  if (!pagination) return null;

  const { page, totalPages, totalItems, pageSize } = pagination;
  const pageRange = getPageRange(page, totalPages);
  const startItem = (page - 1) * pageSize + 1;
  const endItem = Math.min(page * pageSize, totalItems);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 animate-fade-in">
      <p className="text-xs font-mono text-aura-muted">
        Showing{' '}
        <span className="text-aura-text font-semibold">{formatNumber(startItem)}–{formatNumber(endItem)}</span>{' '}
        of{' '}
        <span className="text-aura-accent font-semibold">{formatNumber(totalItems)}</span>{' '}
        records
      </p>

      <div className="flex items-center gap-1">
        {/* First page */}
        <button
          onClick={() => onPageChange(1)}
          disabled={page === 1}
          className="p-1.5 rounded-lg border border-aura-border hover:border-aura-muted disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          title="First page"
        >
          <ChevronsLeft className="w-3.5 h-3.5 text-aura-muted" />
        </button>

        {/* Previous page */}
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          className="p-1.5 rounded-lg border border-aura-border hover:border-aura-muted disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          title="Previous page"
        >
          <ChevronLeft className="w-3.5 h-3.5 text-aura-muted" />
        </button>

        {/* Page numbers */}
        {pageRange.map((item, index) => (
          item === '...' ? (
            <span key={`ellipsis-${index}`} className="px-2 text-aura-muted text-xs font-mono">…</span>
          ) : (
            <button
              key={item}
              onClick={() => onPageChange(item)}
              className={`
                min-w-[32px] h-8 rounded-lg text-xs font-mono border transition-all
                ${item === page
                  ? 'bg-aura-accent text-aura-bg border-aura-accent font-bold'
                  : 'border-aura-border text-aura-muted hover:border-aura-muted hover:text-aura-text'
                }
              `}
            >
              {item}
            </button>
          )
        ))}

        {/* Next page */}
        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page === totalPages}
          className="p-1.5 rounded-lg border border-aura-border hover:border-aura-muted disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          title="Next page"
        >
          <ChevronRight className="w-3.5 h-3.5 text-aura-muted" />
        </button>

        {/* Last page */}
        <button
          onClick={() => onPageChange(totalPages)}
          disabled={page === totalPages}
          className="p-1.5 rounded-lg border border-aura-border hover:border-aura-muted disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          title="Last page"
        >
          <ChevronsRight className="w-3.5 h-3.5 text-aura-muted" />
        </button>
      </div>
    </div>
  );
}
