import SectionTag from "./SectionTag";

export default function CTASection() {
  return (
    <section
      id="participar"
      style={{ position: "relative", padding: "120px 5vw", background: "var(--navy)", textAlign: "center", overflow: "hidden" }}
    >
      {/* blobs de fundo */}
      <div style={{ position: "absolute", width: 700, height: 700, top: -200, left: "50%", transform: "translateX(-50%)", borderRadius: "50%", filter: "blur(80px)", background: "rgba(108,63,197,0.18)", pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "absolute", width: 400, height: 400, bottom: -100, right: -100, borderRadius: "50%", filter: "blur(80px)", background: "rgba(192,63,160,0.12)", pointerEvents: "none", zIndex: 0 }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 680, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <SectionTag>Participar</SectionTag>
        </div>

        <h2
          className="reveal"
          style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 4.5vw, 48px)", fontWeight: 800, letterSpacing: "-0.04em", color: "var(--off-white)", marginBottom: 20, lineHeight: 1.1 }}
        >
          Uma EJUDI mais inovadora começa com quem vive a EJUDI todos os dias.
        </h2>

        <p
          className="reveal reveal-delay-1"
          style={{ fontSize: 17, color: "var(--muted)", marginBottom: 40, lineHeight: 1.75 }}
        >
          O Lab Sprint é um convite para transformar incômodos em caminhos, ideias em protótipos e participação em legado institucional.
        </p>

        <div className="reveal reveal-delay-2" style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
          <a
            href="#"
            style={{ background: "var(--violet)", color: "white", border: "none", padding: "13px 28px", borderRadius: 50, fontFamily: "var(--font-body)", fontSize: 15, fontWeight: 500, cursor: "pointer", textDecoration: "none", transition: "background 0.2s, transform 0.15s, box-shadow 0.2s", display: "inline-flex", alignItems: "center", gap: 8 }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "var(--violet-light)"; e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 28px rgba(108,63,197,0.45)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "var(--violet)"; e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
            Quero participar
          </a>
          <a
            href="#como-funciona"
            style={{ background: "transparent", color: "var(--off-white)", border: "1px solid var(--border2)", padding: "13px 28px", borderRadius: 50, fontFamily: "var(--font-body)", fontSize: 15, fontWeight: 400, cursor: "pointer", textDecoration: "none", transition: "border-color 0.2s, background 0.2s, transform 0.15s", display: "inline-flex", alignItems: "center", gap: 8 }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.background = "rgba(108,63,197,0.08)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border2)"; e.currentTarget.style.background = "transparent"; e.currentTarget.style.transform = "none"; }}
          >
            Ver metodologia
          </a>
        </div>
      </div>
    </section>
  );
}
