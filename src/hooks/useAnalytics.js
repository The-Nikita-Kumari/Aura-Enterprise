// src/hooks/useAnalytics.js
// Custom hook to fetch and manage analytics data for the Command Center dashboard.

import { useState, useEffect } from 'react';

export function useAnalytics() {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch('/api/analytics');
        if (!response.ok) throw new Error(`API error: ${response.status}`);
        const data = await response.json();
        setAnalyticsData(data);
      } catch (err) {
        setError(err.message || 'Failed to fetch analytics');
      } finally {
        setIsLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  return { analyticsData, isLoading, error };
}
