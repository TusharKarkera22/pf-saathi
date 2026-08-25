import Link from 'next/link';

export function AppShell({ children }: { children: React.ReactNode }) {
  return <main className="app-shell">
    <div className="demo-banner"><span className="demo-dot" />Demo data — not connected to EPFO <span aria-hidden>⌄</span></div>
    <header className="topbar"><Link className="brand" href="/"><span>PF</span> Saathi</Link><button className="language" type="button">मराठी <span>⌄</span></button></header>
    {children}
  </main>;
}
