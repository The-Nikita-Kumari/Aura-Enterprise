// src/utils/formatters.js
// Pure utility functions for consistent data formatting across the application.

/**
 * Formats a number as USD currency string.
 * @param {number} value
 * @returns {string} e.g. "$1,234,567.89"
 */
export function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

/**
 * Formats a large number with commas.
 * @param {number} value
 * @returns {string} e.g. "50,000"
 */
export function formatNumber(value) {
  return new Intl.NumberFormat('en-US').format(value);
}

/**
 * Abbreviates large numbers for KPI display.
 * @param {number} value
 * @returns {string} e.g. "$12.4M"
 */
export function formatCompactCurrency(value) {
  if (value >= 1_000_000_000) return `$${(value / 1_000_000_000).toFixed(1)}B`;
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `$${(value / 1_000).toFixed(1)}K`;
  return `$${value.toFixed(2)}`;
}

/**
 * Returns a color classification based on stock level relative to reorder point.
 * @param {number} stockLevel
 * @param {number} reorderPoint
 * @returns {'healthy' | 'low' | 'critical'}
 */
export function getStockStatus(stockLevel, reorderPoint) {
  if (stockLevel === 0) return 'critical';
  if (stockLevel <= reorderPoint) return 'low';
  return 'healthy';
}

/**
 * Maps stock status to Tailwind CSS class names.
 * @param {'healthy' | 'low' | 'critical'} status
 * @returns {string}
 */
export function getStockStatusClasses(status) {
  const map = {
    healthy: 'text-aura-accent bg-aura-accent/10',
    low: 'text-aura-amber bg-aura-amber/10',
    critical: 'text-aura-red bg-aura-red/10',
  };
  return map[status] || map.healthy;
}
