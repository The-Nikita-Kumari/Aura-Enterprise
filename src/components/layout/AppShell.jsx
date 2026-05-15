// src/components/layout/AppShell.jsx
// Root layout component: persistent sidebar navigation + main content area.

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
  LayoutDashboard,
  Table2,
  BarChart3,
  Package,
  Menu,
  X,
  Zap,
} from 'lucide-react';

const NAV_LINKS = [
  { href: '/', label: 'Command Center', icon: LayoutDashboard },
  { href: '/inventory', label: 'Inventory Grid', icon: Table2 },
];

export default function AppShell({ children }) {
  const router = useRouter();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <div className="flex h-screen bg-aura-bg text-aura-text font-body overflow-hidden">
      {/* ── Sidebar ────────────────────────────────────────────────────────── */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 w-64 bg-aura-surface border-r border-aura-border
          flex flex-col transform transition-transform duration-300
          lg:relative lg:translate-x-0
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-aura-border">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-aura-accent/20 animate-pulse-glow">
            <Zap className="w-4 h-4 text-aura-accent" />
          </div>
          <div>
            <p className="font-display font-bold text-sm tracking-widest text-aura-accent uppercase">Aura Engine</p>
            <p className="text-xs text-aura-muted">Enterprise v1.0</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          <p className="px-3 mb-3 text-[10px] font-mono font-semibold tracking-widest text-aura-muted uppercase">Navigation</p>
          {NAV_LINKS.map(({ href, label, icon: Icon }) => {
            const isActive = router.pathname === href;
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setIsMobileOpen(false)}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                  transition-all duration-200 group
                  ${isActive
                    ? 'bg-aura-accent/15 text-aura-accent border border-aura-accent/30'
                    : 'text-aura-muted hover:text-aura-text hover:bg-aura-border/50'
                  }
                `}
              >
                <Icon className={`w-4 h-4 flex-shrink-0 transition-colors ${isActive ? 'text-aura-accent' : 'group-hover:text-aura-text'}`} />
                {label}
                {isActive && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-aura-accent animate-pulse" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-aura-border">
          <div className="flex items-center gap-2">
            <Package className="w-3.5 h-3.5 text-aura-muted" />
            <span className="text-xs text-aura-muted font-mono">50,000 SKUs Active</span>
          </div>
          <div className="mt-1 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-aura-accent animate-pulse" />
            <span className="text-xs text-aura-muted">Live Data Stream</span>
          </div>
        </div>
      </aside>

      {/* Mobile overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* ── Main Content ───────────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="flex items-center justify-between px-6 py-4 bg-aura-surface border-b border-aura-border lg:hidden">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-aura-accent" />
            <span className="font-display font-bold text-sm tracking-widest text-aura-accent uppercase">Aura Engine</span>
          </div>
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="p-2 rounded-lg hover:bg-aura-border transition-colors"
          >
            {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
