# AI Transparency Log

## Log Entry 001 — Debounced Search Hook Architecture

**Problem I was solving:**  
Needed to prevent the search bar from firing an API call on every single keystroke. If a user types "Wireless Headphones" (18 characters), that's 18 API requests — each triggering a full server-side filter of 50,000 records. This is a classic performance anti-pattern.

**AI Prompt Used:**  
> "Explain the correct way to implement a debounced search in React using a custom hook with useEffect and useRef. Why is useEffect the right place to set the timer vs doing it in the onChange handler?"

**AI Response Summary:**  
The AI explained that `useEffect` is the correct place because:
1. It runs *after* the render, so React's state update cycle is already complete.
2. The cleanup function (`return () => clearTimeout(timer)`) is the idiomatic React way to cancel a previous timer when the value changes before the delay expires.
3. Doing it in `onChange` directly would not benefit from React's cleanup cycle, making it harder to properly cancel stale timers.

**What I implemented:**
```javascript
// src/hooks/useDebounce.js
export function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer); // Cleanup cancels stale timer
  }, [value, delay]);
  return debouncedValue;
}
```
The 500ms delay matches the project specification. The `debouncedSearch` value from this hook is what gets sent to the API — not `filters.search` directly.

---

## Log Entry 002 — Server-Side Pagination Strategy

**Problem I was solving:**  
Loading 50,000 rows into the DOM simultaneously would crash the browser (this is the exact problem the client is trying to solve). I needed to architect a pattern where only 50 items are ever fetched and rendered at a time.

**AI Prompt Used:**  
> "What is the correct mental model for server-side pagination in a Next.js API route? How should the API accept page/filter parameters and what response shape should it return?"

**AI Response Summary:**  
The AI recommended:
- Accept `page`, `pageSize`, filter params, and sort params as query string parameters
- Server slices the dataset with `Array.slice(startIndex, endIndex)` where `startIndex = (page - 1) * pageSize`
- Return both the `data` array AND a `pagination` metadata object (`{ page, totalPages, totalItems, hasNextPage, hasPrevPage }`) so the UI can render pagination controls without needing to re-calculate anything

**What I implemented:**
The API route at `/api/inventory` applies filters → sorts → paginates in that exact order (filter first, sort second, paginate last). This ensures the page count reflects the filtered result set, not the total 50k.

---

## Log Entry 003 — CSV Export as Blob (No Backend Required)

**Problem I was solving:**  
Needed to allow warehouse managers to export the *currently filtered* data to CSV without a separate backend download endpoint.

**AI Prompt Used:**  
> "How do I generate a CSV file entirely in the browser using JavaScript and trigger a download without a server?"

**AI Response Summary:**  
The AI explained the `Blob` + `URL.createObjectURL` pattern:
1. Build the CSV string manually (headers + rows joined by `\n`)
2. Wrap in `new Blob([csvContent], { type: 'text/csv' })`
3. Create a temporary object URL with `URL.createObjectURL(blob)`
4. Programmatically click an `<a>` tag with the `download` attribute set
5. **Important:** Call `URL.revokeObjectURL(url)` after the click to free memory

**What I implemented:**  
The `exportToCSV` function in `useInventory.js` fetches the full filtered dataset (bypassing pagination by requesting a very large page), builds the CSV string with properly escaped values (wrapping names in quotes, escaping any embedded quotes with `""`), and downloads it with today's date in the filename.

---

## Log Entry 004 — Recharts Custom Tooltip Pattern

**Problem I was solving:**  
The default Recharts tooltips are styled with inline white backgrounds that clash with the dark theme. Needed to understand how to inject a custom React component as the tooltip.

**AI Prompt Used:**  
> "How do I use a custom React component as a Recharts tooltip?"

**AI Response Summary:**  
Pass a React component to the `content` prop of the `<Tooltip>` element. The component receives `active` (boolean) and `payload` (array of data points) as props. Always guard with `if (!active || !payload?.length) return null`.

**What I implemented:**  
Custom `CustomTooltip` components in both `RestockBarChart.jsx` and `PortfolioPieChart.jsx` that match the Aura dark theme, showing the full product name, SKU, and contextual data.

---
