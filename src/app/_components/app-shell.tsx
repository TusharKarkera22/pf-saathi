import Link from 'next/link';

export function AppShell({ children }: { children: React.ReactNode }) {
  return <main className="app-shell">
    <div className="demo-banner"><span className="demo-dot" />Demo data - not connected to EPFO <span aria-hidden>⌄</span></div>
    <header className="topbar"><Link className="brand" href="/"><span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><path d="M7 24.5V8.5h8.3c4.2 0 6.7 2.1 6.7 5.6 0 3.6-2.6 5.7-6.7 5.7H11.7" stroke="currentColor" strokeWidth="3.25" strokeLinecap="round" strokeLinejoin="round"/><path d="M18.8 22.4 22 25.6l5.2-5.3" stroke="currentColor" strokeWidth="3.25" strokeLinecap="round" strokeLinejoin="round"/></svg></span><span>PF Saathi</span></Link><button className="language" type="button">मराठी <span>⌄</span></button></header>
    {children}
  </main>;
}
