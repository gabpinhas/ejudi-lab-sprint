"use client";
import { useEffect, useState } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#sobre", label: "Sobre" },
    { href: "#como-funciona", label: "Metodologia" },
    { href: "#cronograma", label: "Cronograma" },
    { href: "#radar", label: "Radar" },
    { href: "#participar", label: "Participar" },
  ];

  return (
    <>
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: "0 5vw",
          height: 68,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          transition: "background 0.3s, backdrop-filter 0.3s, box-shadow 0.3s",
          background: scrolled ? "rgba(13,11,26,0.85)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          boxShadow: scrolled ? "0 1px 0 rgba(108,63,197,0.2)" : "none",
        }}
      >
        <a href="#hero" style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 18, background: "linear-gradient(135deg, var(--violet-light), var(--mint))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", textDecoration: "none", letterSpacing: "-0.02em" }}>
          EJUDI Lab Sprint
        </a>

        <nav style={{ display: "flex", alignItems: "center", gap: 28 }} className="hidden-mobile">
          {links.map((l) => (
            <a key={l.href} href={l.href} style={{ fontSize: 14, color: "var(--muted)", textDecoration: "none", transition: "color 0.2s", letterSpacing: "0.01em" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--off-white)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#participar" className="hidden-mobile" style={{ background: "var(--violet)", color: "white", border: "none", padding: "9px 20px", borderRadius: 50, fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 500, cursor: "pointer", textDecoration: "none", transition: "background 0.2s, transform 0.15s, box-shadow 0.2s", display: "inline-block" }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "var(--violet-light)"; e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.boxShadow = "0 6px 20px rgba(108,63,197,0.4)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "var(--violet)"; e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
        >
          Quero participar
        </a>

        <button onClick={() => setMobileOpen((v) => !v)} className="show-mobile" aria-label="Menu"
          style={{ background: "none", border: "none", cursor: "pointer", color: "var(--off-white)", padding: 8 }}
        >
          <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </header>

      {mobileOpen && (
        <div style={{ position: "fixed", top: 68, left: 0, right: 0, background: "rgba(13,11,26,0.97)", backdropFilter: "blur(20px)", padding: "20px 5vw 28px", zIndex: 99, flexDirection: "column", gap: 16, borderBottom: "1px solid var(--border)", display: "flex" }}>
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setMobileOpen(false)} style={{ fontSize: 16, color: "var(--muted)", textDecoration: "none", padding: "8px 0" }}>
              {l.label}
            </a>
          ))}
          <a href="#participar" onClick={() => setMobileOpen(false)} style={{ background: "var(--violet)", color: "white", padding: "13px 28px", borderRadius: 50, textAlign: "center", textDecoration: "none", fontSize: 15, fontWeight: 500, marginTop: 8 }}>
            Quero participar
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) { .hidden-mobile { display: none !important; } }
        @media (min-width: 769px) { .show-mobile { display: none !important; } }
      `}</style>
    </>
  );
}
