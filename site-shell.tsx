import { Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'

export function BrandMark({ light = false }: { light?: boolean }) {
  return <img className={`brand-mark-image${light ? ' brand-mark-image-light' : ''}`} src="/brand/fj-emblem.jpg" alt="FJ Build & Electrics logo" />
}

export function SiteShell({ children }: { children: ReactNode }) {
  return <>
    <header className="site-header">
      <Link to="/" className="brand-lockup" aria-label="FJ Builds and Electrics home"><BrandMark /><span className="brand-name">FJ BUILDS <b>&</b> ELECTRICS</span></Link>
      <nav className="main-nav" aria-label="Main navigation">
        <Link to="/" activeOptions={{ exact: true }}>Home</Link>
        <Link to="/bricklaying-booking">Bricklaying</Link>
        <Link to="/electrical-booking">Electrical</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <Link to="/contact" className="header-cta">Request a quote <span>↗</span></Link>
    </header>
    <main>{children}</main>
    <footer className="site-footer">
      <div className="footer-top">
        <div><BrandMark light /><p className="footer-brand">FJ BUILDS <b>&</b> ELECTRICS</p><p className="footer-copy">Practical property improvements. Careful workmanship. Clear communication.</p></div>
        <div className="footer-links"><span>Explore</span><Link to="/bricklaying-booking">Bricklaying enquiries</Link><Link to="/electrical-booking">Electrical enquiries</Link><Link to="/contact">Contact</Link></div>
        <div className="footer-links"><span>Service area</span><p>Greater Manchester and surrounding areas</p><p>Appointments by arrangement</p><a href="mailto:fj_builds%26electrics@gmail.com">fj_builds&amp;electrics@gmail.com ↗</a></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} FJ Builds & Electrics</span><span>Work accepted only within the appropriate qualifications and legal requirements.</span></div>
    </footer>
  </>
}

export function SectionLabel({ children }: { children: ReactNode }) { return <p className="section-label">{children}</p> }
