// src/pages/api/inventory.js
// Server-side pagination and filtering endpoint

import { getFullInventory, CATEGORIES } from '../../data/mockInventory';

const PAGE_SIZE = 50;

const SORT_FIELDS = ['name', 'category', 'price', 'stockLevel', 'totalValue', 'lastUpdated'];
const SORT_DIRECTIONS = ['asc', 'desc'];

function applyFilters(inventory, { search, category, maxStock, minPrice, maxPrice }) {
  let results = inventory;

  if (search && search.trim()) {
    const query = search.toLowerCase().trim();
    results = results.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.sku.toLowerCase().includes(query) ||
        item.supplier.toLowerCase().includes(query)
    );
  }

  if (category && category !== 'all') {
    results = results.filter((item) => item.category === category);
  }

  if (maxStock !== undefined && maxStock !== null && maxStock !== '') {
    const threshold = Number(maxStock);
    if (!isNaN(threshold)) {
      results = results.filter((item) => item.stockLevel <= threshold);
    }
  }

  if (minPrice !== undefined && minPrice !== null && minPrice !== '') {
    const min = Number(minPrice);
    if (!isNaN(min)) {
      results = results.filter((item) => item.price >= min);
    }
  }

  if (maxPrice !== undefined && maxPrice !== null && maxPrice !== '') {
    const max = Number(maxPrice);
    if (!isNaN(max)) {
      results = results.filter((item) => item.price <= max);
    }
  }

  return results;
}

function applySort(items, sortField, sortDirection) {
  if (!sortField || !SORT_FIELDS.includes(sortField)) return items;
  const dir = sortDirection === 'desc' ? -1 : 1;

  return [...items].sort((a, b) => {
    const aVal = a[sortField];
    const bVal = b[sortField];
    if (typeof aVal === 'string') return aVal.localeCompare(bVal) * dir;
    return (aVal - bVal) * dir;
  });
}

export default function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const {
    page = '1',
    search = '',
    category = 'all',
    maxStock,
    minPrice,
    maxPrice,
    sortField = 'name',
    sortDirection = 'asc',
    export: isExport,
  } = req.query;

  try {
    const fullInventory = getFullInventory();

    const filtered = applyFilters(fullInventory, { search, category, maxStock, minPrice, maxPrice });
    const sorted = applySort(filtered, sortField, sortDirection);

    // Export mode: skip pagination and return all filtered records
    if (isExport === 'true') {
      return res.status(200).json({ data: sorted });
    }

    // Normal paginated mode
    const pageNum = Math.max(1, parseInt(page, 10));
    const totalItems = sorted.length;
    const totalPages = Math.ceil(totalItems / PAGE_SIZE);
    const startIndex = (pageNum - 1) * PAGE_SIZE;
    const endIndex = startIndex + PAGE_SIZE;
    const pageData = sorted.slice(startIndex, endIndex);

    res.status(200).json({
      data: pageData,
      pagination: {
        page: pageNum,
        pageSize: PAGE_SIZE,
        totalItems,
        totalPages,
        hasNextPage: pageNum < totalPages,
        hasPrevPage: pageNum > 1,
      },
    });
  } catch (error) {
    console.error('Inventory API error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}
