# Aura Enterprise Engine

A lightning-fast, enterprise-grade inventory management dashboard built with **Next.js 14**, **React 18**, and **Recharts**. Designed to handle 50,000+ SKUs without browser degradation.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
src/
├── components/
│   ├── charts/
│   │   ├── RestockBarChart.jsx      # Widget 1: Top 10 low-stock bar chart
│   │   └── PortfolioPieChart.jsx    # Widget 2: Category value pie chart
│   ├── layout/
│   │   └── AppShell.jsx             # Root layout: sidebar + main area
│   └── ui/
│       ├── FilterBar.jsx            # Search, category, stock, price filters
│       ├── InventoryTable.jsx       # Data grid with sticky headers + sort
│       ├── KpiCards.jsx             # Summary KPI cards
│       └── Pagination.jsx           # Server-side pagination controls
├── data/
│   └── mockInventory.js             # Deterministic 50K SKU generator
├── hooks/
│   ├── useAnalytics.js              # Analytics data fetching hook
│   ├── useDebounce.js               # 500ms debounce hook
│   └── useInventory.js              # Inventory state, filtering, CSV export
├── pages/
│   ├── api/
│   │   ├── analytics.js             # GET /api/analytics
│   │   └── inventory.js             # GET /api/inventory?page=1&search=...
│   ├── _app.jsx
│   ├── _document.jsx
│   ├── index.jsx                    # Command Center (dashboard)
│   └── inventory.jsx                # Inventory Grid page
├── styles/
│   └── globals.css
└── utils/
    └── formatters.js                # Currency, number, status formatters
```

---

## ✅ Feature Checklist

### Requirement 1: Enterprise Data Grid
- [x] **Server-Side Pagination** — API returns exactly 50 items per request
- [x] **Debounced Omnisearch** — 500ms debounce, queries by name/SKU/supplier
- [x] **Category Dropdown Filter** — All 10 product categories
- [x] **Max Stock Filter** — Filter items with stock ≤ threshold
- [x] **Price Range Filter** — Min/max price inputs
- [x] **Sticky Headers** — Table header stays visible while scrolling
- [x] **Sortable Columns** — Click any column header to sort asc/desc

### Requirement 2: Command Center Dashboard
- [x] **KPI Cards** — Total SKUs, Total Inventory Value, Out of Stock, Low Stock
- [x] **Restock Priority Bar Chart** — Top 10 lowest-stock products
- [x] **Portfolio Distribution Pie Chart** — Valuation by category
- [x] **Stock Status Summary** — Healthy / Low / Out of Stock counts

### Requirement 3: Export Module
- [x] **CSV Export** — Exports all currently-filtered data with proper escaping
- [x] **Client-side Blob** — No server required, auto-downloads with dated filename

---

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| `--aura-bg` | `#0A0C10` | Page background |
| `--aura-surface` | `#111318` | Cards, sidebar |
| `--aura-border` | `#1E2229` | Borders |
| `--aura-accent` | `#00D4AA` | Primary actions, highlights |
| `--aura-amber` | `#F59E0B` | Low stock warnings |
| `--aura-red` | `#EF4444` | Critical/out of stock |

---

## 🔌 API Reference

### `GET /api/inventory`

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `page` | number | 1 | Page number |
| `search` | string | "" | Search query (name, SKU, supplier) |
| `category` | string | "all" | Category filter |
| `maxStock` | number | — | Max stock level threshold |
| `minPrice` | number | — | Minimum unit price |
| `maxPrice` | number | — | Maximum unit price |
| `sortField` | string | "name" | Column to sort by |
| `sortDirection` | string | "asc" | "asc" or "desc" |

**Response:** `{ data: Item[], pagination: PaginationMeta }`

---

### `GET /api/analytics`

Returns pre-computed analytics:
- `kpis` — Summary KPI values
- `restockPriority` — Top 10 lowest-stock items
- `portfolioDistribution` — Value by category
- `stockStatusData` — Healthy/Low/Out Of Stock counts

---