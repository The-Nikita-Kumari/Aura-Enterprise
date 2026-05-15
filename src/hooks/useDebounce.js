// src/hooks/useDebounce.js
// Custom hook that delays updating a value until after a specified wait period.
// Used to prevent excessive API calls during rapid user input (e.g., search bar).

import { useState, useEffect } from 'react';

/**
 * @param {*} value - The value to debounce
 * @param {number} delay - Delay in milliseconds (default: 500ms per project spec)
 * @returns {*} The debounced value
 */
export function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cleanup: cancel the timer if value changes before delay expires
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
