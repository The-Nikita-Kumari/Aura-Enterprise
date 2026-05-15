// src/pages/index.jsx
// Command Center: Executive analytics dashboard with KPI cards and charts.

import Head from 'next/head';
import Link from 'next/link';
import { ArrowRight, RefreshCw } from 'lucide-react';
import { useAnalytics } from '../hooks/useAnalytics';
import KpiCards from '../components/ui/KpiCards';
import RestockBarChart from '../components/charts/RestockBarChart';
import PortfolioPieChart from '../components/charts/PortfolioPieChart';

function PageHeader() {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      <div>
        <p className="text-xs font-mono text-aura-accent uppercase tracking-widest mb-1">Aura Enterprise Engine</p>
        <h1 className="text-2xl font-display font-bold text-aura-text">Command Center</h1>
        <p className="text-sm text-aura-muted mt-0.5">Executive overview · Real-time analytics</p>
      </div>
      <Link
        href="/inventory"
        className="self-start sm:self-auto flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-aura-accent/10 hover:bg-aura-accent/20 text-aura-accent border border-aura-accent/30 rounded-lg transition-all"
      >
        Open Inventory Grid
        <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    </div>
  );
}

export default function CommandCenter() {
  const { analyticsData, isLoading, error } = useAnalytics();

  return (
    <>
      <Head>
        <title>Command Center | Aura Engine</title>
      </Head>

      <div className="p-6 max-w-screen-2xl mx-auto space-y-6 animate-slide-up">
        <PageHeader />

        {error && (
          <div className="bg-aura-red/10 border border-aura-red/30 rounded-xl p-4 text-aura-red text-sm font-mono">
            Error loading analytics: {error}
          </div>
        )}

        {/* KPI Summary Cards */}
        <section>
          <p className="text-[10px] font-mono font-semibold text-aura-muted uppercase tracking-widest mb-3">
            Key Performance Indicators
          </p>
          <KpiCards kpis={analyticsData?.kpis} isLoading={isLoading} />
        </section>

        {/* Charts Row */}
        <section>
          <p className="text-[10px] font-mono font-semibold text-aura-muted uppercase tracking-widest mb-3">
            Analytics Widgets
          </p>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            <RestockBarChart
              data={analyticsData?.restockPriority}
              isLoading={isLoading}
            />
            <PortfolioPieChart
              data={analyticsData?.portfolioDistribution}
              isLoading={isLoading}
            />
          </div>
        </section>

        <p className="text-[10px] text-aura-muted/40 font-mono text-right pb-2">
          Aura Engine v1.0 · Data refreshed on load · {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>
    </>
  );
}
