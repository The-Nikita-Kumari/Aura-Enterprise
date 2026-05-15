// src/pages/api/analytics.js
// Pre-computed analytics endpoint for dashboard KPIs and chart data

import { getFullInventory } from '../../data/mockInventory';

export default function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const inventory = getFullInventory();

    // ── KPI Summary Cards ──────────────────────────────────────────────────────
    const totalSKUs = inventory.length;
    const totalInventoryValue = inventory.reduce((sum, item) => sum + item.totalValue, 0);
    const outOfStockItems = inventory.filter((item) => item.isOutOfStock).length;
    const lowStockItems = inventory.filter((item) => item.isLowStock && !item.isOutOfStock).length;
    const healthyStockItems = inventory.filter((i) => i.stockLevel > i.reorderPoint).length;

    // ── Widget 1: Top 10 Restock Priority (lowest stock) ──────────────────────
    const restockPriority = [...inventory]
      .filter((item) => !item.isOutOfStock)
      .sort((a, b) => a.stockLevel - b.stockLevel)
      .slice(0, 10)
      .map((item) => ({
        name: item.name.length > 22 ? item.name.substring(0, 22) + '…' : item.name,
        fullName: item.name,
        stockLevel: item.stockLevel,
        reorderPoint: item.reorderPoint,
        sku: item.sku,
        category: item.category,
      }));

    // ── Widget 2: Portfolio Distribution by Category Value ──────────────────────
    const categoryValueMap = inventory.reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + item.totalValue;
      return acc;
    }, {});

    const portfolioDistribution = Object.entries(categoryValueMap)
      .map(([name, value]) => ({
        name,
        value: +value.toFixed(2),
        percentage: +((value / totalInventoryValue) * 100).toFixed(1),
      }))
      .sort((a, b) => b.value - a.value);

    // ── Widget 3: Stock status breakdown ────────────────────────────────────────
    const stockStatusData = [
      { name: 'Healthy Stock', value: inventory.filter((i) => i.stockLevel > i.reorderPoint).length },
      { name: 'Low Stock', value: lowStockItems },
      { name: 'Out of Stock', value: outOfStockItems },
    ];

    res.status(200).json({
      kpis: {
        totalSKUs,
        totalInventoryValue: +totalInventoryValue.toFixed(2),
        outOfStockItems,
        lowStockItems,
        healthyStockItems,
      },
      restockPriority,
      portfolioDistribution,
      stockStatusData,
    });
  } catch (error) {
    console.error('Analytics API error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}
