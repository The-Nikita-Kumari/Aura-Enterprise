// src/data/mockInventory.js
// Deterministic pseudo-random mock data generator for 50,000 SKUs

const CATEGORIES = [
  'Electronics',
  'Apparel',
  'Home & Kitchen',
  'Sports & Outdoors',
  'Automotive',
  'Office Supplies',
  'Health & Beauty',
  'Toys & Games',
  'Books & Media',
  'Food & Beverage',
];

const PRODUCT_PREFIXES = {
  Electronics: ['Wireless', 'Smart', 'Bluetooth', 'HD', '4K', 'USB-C', 'Portable', 'Digital', 'LED', 'Solar'],
  Apparel: ['Premium', 'Classic', 'Slim-Fit', 'Organic', 'Performance', 'Casual', 'Formal', 'Vintage', 'Sport', 'All-Season'],
  'Home & Kitchen': ['Stainless', 'Non-Stick', 'Ceramic', 'Bamboo', 'Compact', 'Heavy-Duty', 'Eco', 'Pro-Grade', 'Insulated', 'Multi-Use'],
  'Sports & Outdoors': ['Pro', 'Ultra', 'Trail', 'Competition', 'Training', 'Tactical', 'Breathable', 'Waterproof', 'Lightweight', 'Durable'],
  Automotive: ['Heavy-Duty', 'Universal', 'OEM', 'Performance', 'Waterproof', 'Chrome', 'Matte', 'LED', 'Digital', 'Premium'],
  'Office Supplies': ['Ergonomic', 'Adjustable', 'Mesh', 'Executive', 'Compact', 'Multi-Port', 'Wireless', 'Color', 'Recycled', 'Heavy-Duty'],
  'Health & Beauty': ['Natural', 'Organic', 'Clinical', 'Hypoallergenic', 'Dermatologist', 'Premium', 'Essential', 'Ultra', 'Bio', 'Pure'],
  'Toys & Games': ['Interactive', 'Educational', 'STEM', 'Classic', 'Premium', 'Deluxe', 'Mini', 'Giant', 'Glow-in-Dark', 'Remote-Control'],
  'Books & Media': ['Bestseller', 'Collector\'s', 'Illustrated', 'Anniversary', 'Digital', 'Hardcover', 'Special', 'Limited', 'Signed', 'Bundle'],
  'Food & Beverage': ['Organic', 'Artisan', 'Premium', 'Cold-Brew', 'Plant-Based', 'Gluten-Free', 'Non-GMO', 'Keto', 'Vegan', 'Raw'],
};

const PRODUCT_NAMES = {
  Electronics: ['Headphones', 'Speaker', 'Charger', 'Mouse', 'Keyboard', 'Monitor', 'Webcam', 'Router', 'SSD Drive', 'Earbuds', 'Tablet Stand', 'Power Bank', 'Smart Watch', 'Projector', 'Microphone'],
  Apparel: ['T-Shirt', 'Jacket', 'Hoodie', 'Joggers', 'Dress Shirt', 'Polo Shirt', 'Jeans', 'Blazer', 'Shorts', 'Leggings', 'Sweater', 'Vest', 'Windbreaker', 'Chinos', 'Cardigan'],
  'Home & Kitchen': ['Knife Set', 'Cutting Board', 'Blender', 'Coffee Maker', 'Air Fryer', 'Pot Set', 'Bowl Set', 'Storage Containers', 'Dish Rack', 'Toaster', 'Can Opener', 'Salad Spinner', 'Measuring Cups', 'Skillet', 'Wok'],
  'Sports & Outdoors': ['Backpack', 'Water Bottle', 'Yoga Mat', 'Resistance Bands', 'Tent', 'Sleeping Bag', 'Hiking Boots', 'Gloves', 'Helmet', 'Sunglasses', 'Jump Rope', 'Dumbbell Set', 'Trekking Poles', 'Cooler', 'Headlamp'],
  Automotive: ['Floor Mats', 'Car Charger', 'Dash Cam', 'Air Freshener', 'Seat Covers', 'Jump Starter', 'Tire Inflator', 'Car Cover', 'Mirror Mount', 'Organizer', 'Wiper Blades', 'Key Fob', 'Cup Holder', 'Tool Kit', 'LED Lights'],
  'Office Supplies': ['Desk Chair', 'Monitor Stand', 'Desk Lamp', 'Pen Set', 'Notebook', 'Stapler', 'File Folders', 'Mouse Pad', 'Cable Organizer', 'Whiteboard', 'Sticky Notes', 'Label Maker', 'Paper Shredder', 'Desk Organizer', 'USB Hub'],
  'Health & Beauty': ['Face Serum', 'Moisturizer', 'Shampoo', 'Conditioner', 'Body Lotion', 'Sunscreen', 'Eye Cream', 'Vitamin C', 'Multivitamin', 'Protein Powder', 'Face Mask', 'Lip Balm', 'Hair Oil', 'Body Wash', 'Exfoliator'],
  'Toys & Games': ['Building Blocks', 'Board Game', 'Puzzle', 'Action Figure', 'Doll', 'RC Car', 'Drone', 'Art Set', 'Science Kit', 'Card Game', 'Plush Toy', 'Play-Doh', 'Marble Run', 'Train Set', 'Craft Kit'],
  'Books & Media': ['Novel', 'Cookbook', 'Journal', 'Planner', 'Art Book', 'Biography', 'Self-Help', 'Sci-Fi Novel', 'Mystery Novel', 'Atlas', 'Dictionary', 'Comic Book', 'Manga', 'Coloring Book', 'Workbook'],
  'Food & Beverage': ['Coffee Beans', 'Green Tea', 'Protein Bar', 'Trail Mix', 'Olive Oil', 'Hot Sauce', 'Granola', 'Honey', 'Dark Chocolate', 'Kombucha', 'Nuts Mix', 'Jerky', 'Dried Fruit', 'Seasoning Set', 'Matcha Powder'],
};

const WAREHOUSES = ['CHI-NORTH', 'CHI-SOUTH', 'CHI-WEST', 'IND-CENTRAL', 'MKE-EAST', 'STL-HUB', 'DET-MAIN', 'CIN-WEST'];
const SUPPLIERS = ['Global Trade Co.', 'MidWest Supply', 'Pacific Imports', 'NorthStar Dist.', 'Eastern Wholesale', 'Premier Goods LLC', 'AllSource Corp', 'Apex Direct'];

// Seeded PRNG for deterministic data
function seededRandom(seed) {
  let s = seed;
  return function () {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

function generateSKU(index) {
  const category = CATEGORIES[index % CATEGORIES.length];
  const rand = seededRandom(index * 137 + 42);

  const prefixes = PRODUCT_PREFIXES[category];
  const names = PRODUCT_NAMES[category];

  const prefix = prefixes[Math.floor(rand() * prefixes.length)];
  const name = names[Math.floor(rand() * names.length)];
  const variant = Math.floor(rand() * 5) + 1;

  const priceBase = { Electronics: 29.99, Apparel: 19.99, 'Home & Kitchen': 14.99, 'Sports & Outdoors': 24.99, Automotive: 12.99, 'Office Supplies': 9.99, 'Health & Beauty': 16.99, 'Toys & Games': 13.99, 'Books & Media': 11.99, 'Food & Beverage': 8.99 };
  const price = +(priceBase[category] + rand() * 200).toFixed(2);
  const stockLevel = Math.floor(rand() * 500);
  const reorderPoint = Math.floor(rand() * 30) + 5;

  const skuCode = `SKU-${category.substring(0, 3).toUpperCase().replace(/[^A-Z]/g, 'X')}-${String(index + 1).padStart(5, '0')}`;

  return {
    id: index + 1,
    sku: skuCode,
    name: `${prefix} ${name} ${variant > 3 ? `v${variant}` : ''}`.trim(),
    category,
    price,
    stockLevel,
    reorderPoint,
    warehouse: WAREHOUSES[Math.floor(rand() * WAREHOUSES.length)],
    supplier: SUPPLIERS[Math.floor(rand() * SUPPLIERS.length)],
    totalValue: +(price * stockLevel).toFixed(2),
    isLowStock: stockLevel <= reorderPoint,
    isOutOfStock: stockLevel === 0,
    lastUpdated: new Date(Date.now() - Math.floor(rand() * 30) * 86400000).toISOString().split('T')[0],
  };
}

// Generate and cache full dataset
let _cachedInventory = null;

export function getFullInventory() {
  if (!_cachedInventory) {
    _cachedInventory = Array.from({ length: 50000 }, (_, i) => generateSKU(i));
  }
  return _cachedInventory;
}

export { CATEGORIES };
