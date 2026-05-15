// src/hooks/useInventory.js
// Custom hook that manages all server-state for the inventory data grid:
// fetching, pagination, filtering, sorting, and loading/error states.

import { useState, useEffect, useCallback } from 'react';
import { useDebounce } from './useDebounce';

const INITIAL_FILTERS = {
  search: '',
  category: 'all',
  maxStock: '',
  minPrice: '',
  maxPrice: '',
};

const INITIAL_SORT = {
  field: 'name',
  direction: 'asc',
};

export function useInventory() {
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [sort, setSort] = useState(INITIAL_SORT);
  const [currentPage, setCurrentPage] = useState(1);

  const [inventoryData, setInventoryData] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Debounce only the search query to avoid excessive API calls
  const debouncedSearch = useDebounce(filters.search, 500);

  const buildQueryString = useCallback(
    (page) => {
      const params = new URLSearchParams({
        page: String(page),
        search: debouncedSearch,
        category: filters.category,
        sortField: sort.field,
        sortDirection: sort.direction,
      });

      if (filters.maxStock !== '') params.set('maxStock', filters.maxStock);
      if (filters.minPrice !== '') params.set('minPrice', filters.minPrice);
      if (filters.maxPrice !== '') params.set('maxPrice', filters.maxPrice);

      return params.toString();
    },
    [debouncedSearch, filters.category, filters.maxStock, filters.minPrice, filters.maxPrice, sort]
  );

  const fetchInventory = useCallback(async (page) => {
    setIsLoading(true);
    setError(null);

    try {
      const queryString = buildQueryString(page);
      const response = await fetch(`/api/inventory?${queryString}`);

      if (!response.ok) throw new Error(`API error: ${response.status}`);

      const json = await response.json();
      setInventoryData(json.data);
      setPagination(json.pagination);
    } catch (err) {
      setError(err.message || 'Failed to fetch inventory');
    } finally {
      setIsLoading(false);
    }
  }, [buildQueryString]);

  // Reset to page 1 when filters or sort changes
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, filters.category, filters.maxStock, filters.minPrice, filters.maxPrice, sort]);

  // Fetch data when page changes or filters settle
  useEffect(() => {
    fetchInventory(currentPage);
  }, [currentPage, fetchInventory]);

  // ── Public API ────────────────────────────────────────────────────────────────

  const updateFilter = useCallback((key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(INITIAL_FILTERS);
    setSort(INITIAL_SORT);
  }, []);

  const handleSort = useCallback((field) => {
    setSort((prev) => ({
      field,
      direction: prev.field === field && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  }, []);

  const goToPage = useCallback((page) => {
    setCurrentPage(page);
  }, []);

  // CSV export: fetches ALL filtered records by bypassing pagination via export=true flag
  const exportToCSV = useCallback(async () => {
    try {
      const params = new URLSearchParams({
        search: debouncedSearch,
        category: filters.category,
        sortField: sort.field,
        sortDirection: sort.direction,
        export: 'true', // Signals API to skip pagination and return all matches
      });

      if (filters.maxStock !== '') params.set('maxStock', filters.maxStock);
      if (filters.minPrice !== '') params.set('minPrice', filters.minPrice);
      if (filters.maxPrice !== '') params.set('maxPrice', filters.maxPrice);

      const response = await fetch(`/api/inventory?${params.toString()}`);
      const json = await response.json();

      const allData = json.data;

      const CSV_HEADERS = ['SKU', 'Product Name', 'Category', 'Price ($)', 'Stock Level', 'Reorder Point', 'Total Value ($)', 'Warehouse', 'Supplier', 'Last Updated'];

      const rows = allData.map((item) => [
        item.sku,
        `"${item.name.replace(/"/g, '""')}"`,
        item.category,
        item.price,
        item.stockLevel,
        item.reorderPoint,
        item.totalValue,
        item.warehouse,
        `"${item.supplier}"`,
        item.lastUpdated,
      ]);

      const csvContent = [CSV_HEADERS.join(','), ...rows.map((r) => r.join(','))].join('\n');

      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `aura-inventory-export-${new Date().toISOString().split('T')[0]}.csv`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('CSV export failed:', err);
    }
  }, [debouncedSearch, filters, sort]);

  return {
    inventoryData,
    pagination,
    isLoading,
    error,
    filters,
    sort,
    currentPage,
    updateFilter,
    resetFilters,
    handleSort,
    goToPage,
    exportToCSV,
  };
}
