import './globals.css';
import type { ReactNode } from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'Agentic POS & BI',
  description: 'AI-Powered POS & Business Intelligence Platform'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header style={{display:'flex',alignItems:'center',gap:16,padding:'12px 20px',borderBottom:'1px solid #eee'}}>
          <Link href="/" style={{fontWeight:700}}>Agentic POS</Link>
          <nav style={{display:'flex',gap:12}}>
            <Link href="/pos">POS</Link>
            <Link href="/restaurant">Restaurant</Link>
            <Link href="/retail">Retail</Link>
            <Link href="/analytics">Analytics</Link>
            <Link href="/crm">CRM</Link>
            <Link href="/assistant">AI Assistant</Link>
            <Link href="/admin">Admin</Link>
          </nav>
        </header>
        <main style={{padding:20, maxWidth:1200, margin:'0 auto'}}>{children}</main>
      </body>
    </html>
  );
}
