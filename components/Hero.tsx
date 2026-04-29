export default function Hero() {
  const badges = [
    { label: "Evento Interno", highlight: false },
    { label: "30 dias de preparação", highlight: false },
    { label: "Baixo custo", highlight: false },
    { label: "Mini Hackathon", highlight: true },
    { label: "Cultura de Inovação", highlight: true },
  ];

  const steps = [
    { num: "01", label: "Etapa 01", title: "Dor identificada", cls: "d1" },
    { num: "02", label: "Etapa 02", title: "Ideia estruturada", cls: "d2" },
    { num: "03", label: "Etapa 03", title: "Protótipo construído", cls: "d3" },
    { num: "04", label: "Etapa 04", title: "Teste piloto", cls: "d4" },
  ];

  const dotColors: Record<string, string> = {
    d1: "rgba(108,63,197,0.25)",
    d2: "rgba(192,63,160,0.2)",
    d3: "rgba(91,164,245,0.2)",
    d4: "rgba(45,219,180,0.2)",
  };
  const textColors: Record<string, string> = {
    d1: "var(--violet-light)",
    d2: "#E88FD0",
    d3: "var(--sky)",
    d4: "var(--mint)",
  };

  return (
    <section id="hero" style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "120px 5vw 80px", position: "relative", overflow: "hidden" }}>
      <div className="blob blob-violet" style={{ width: 600, height: 600, top: -100, left: -150 }} />
      <div className="blob blob-magenta" style={{ width: 400, height: 400, top: 200, right: -100 }} />

      <div style={{ position: "relative", zIndex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center", width: "100%", maxWidth: 1200, margin: "0 auto" }} className="hero-grid">
        <div>
          <div className="reveal" style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 28 }}>
            {badges.map((b) => (
              <span key={b.label} style={{
                fontSize: 12, fontWeight: 500, letterSpacing: "0.04em", padding: "5px 12px", borderRadius: 50,
                border: `1px solid ${b.highlight ? "rgba(45,219,180,0.3)" : "var(--border)"}`,
                color: b.highlight ? "var(--mint)" : "var(--muted)",
                background: b.highlight ? "rgba(45,219,180,0.07)" : "rgba(108,63,197,0.08)",
              }}>
                {b.label}
              </span>
            ))}
          </div>

          <h1 className="reveal reveal-delay-1" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(32px, 4.5vw, 56px)", fontWeight: 800, lineHeight: 1.08, letterSpacing: "-0.04em", color: "var(--off-white)", marginBottom: 24 }}>
            Da{" "}
            <span style={{ background: "linear-gradient(135deg, var(--violet-light) 0%, var(--mint) 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              dor
            </span>{" "}
            ao protótipo: uma sprint de inovação para transformar a EJUDI por dentro.
          </h1>

          <p className="reveal reveal-delay-2" style={{ fontSize: 17, color: "var(--muted)", lineHeight: 1.75, maxWidth: 520, marginBottom: 40 }}>
            O EJUDI Lab Sprint é uma experiência interna de inovação onde membros identificam dores reais da instituição, constroem soluções viáveis e deixam um legado prático para a Diretoria de Inovação.
          </p>

          <div className="reveal reveal-delay-3" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a href="#como-funciona" className="btn-primary">
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><polyline points="12 8 16 12 12 16" /><line x1="8" y1="12" x2="16" y2="12" /></svg>
              Conhecer a dinâmica
            </a>
            <a href="#cronograma" className="btn-ghost">Ver cronograma</a>
          </div>
        </div>

        <div className="flow-card reveal reveal-delay-2">
          <div style={{ fontFamily: "var(--font-display)", fontSize: 14, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--mint)", marginBottom: 24, display: "flex", alignItems: "center", gap: 8 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
            Jornada do evento
            <span style={{ flex: 1, height: 1, background: "var(--border2)" }} />
          </div>
          {steps.map((s, i) => (
            <div key={s.num} style={{ display: "flex", alignItems: "flex-start", gap: 16, padding: "16px 0", borderTop: i > 0 ? "1px solid var(--border2)" : "none" }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 600, flexShrink: 0, marginTop: 2, background: dotColors[s.cls], color: textColors[s.cls] }}>
                {i + 1}
              </div>
              <div>
                <div style={{ fontSize: 13, color: "var(--muted2)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 2 }}>{s.label}</div>
                <div style={{ fontSize: 15, fontWeight: 500, color: "var(--off-white)" }}>{s.title}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .blob { position: absolute; border-radius: 50%; filter: blur(80px); pointer-events: none; z-index: 0; }
        .blob-violet { background: rgba(108,63,197,0.18); }
        .blob-magenta { background: rgba(192,63,160,0.12); }
        .blob-mint { background: rgba(45,219,180,0.08); }
        .flow-card { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 32px; position: relative; overflow: hidden; transition: box-shadow 0.3s; }
        .flow-card::before { content: ''; position: absolute; inset: 0; background: linear-gradient(135deg, rgba(108,63,197,0.12) 0%, transparent 60%); pointer-events: none; }
        .flow-card:hover { box-shadow: 0 0 48px rgba(108,63,197,0.25); }
        .btn-primary { background: var(--violet); color: white; border: none; padding: 13px 28px; border-radius: 50px; font-family: var(--font-body); font-size: 15px; font-weight: 500; cursor: pointer; text-decoration: none; transition: background 0.2s, transform 0.15s, box-shadow 0.2s; display: inline-flex; align-items: center; gap: 8px; }
        .btn-primary:hover { background: var(--violet-light); transform: translateY(-2px); box-shadow: 0 8px 28px rgba(108,63,197,0.45); }
        .btn-ghost { background: transparent; color: var(--off-white); border: 1px solid var(--border2); padding: 13px 28px; border-radius: 50px; font-family: var(--font-body); font-size: 15px; font-weight: 400; cursor: pointer; text-decoration: none; transition: border-color 0.2s, background 0.2s, transform 0.15s; display: inline-flex; align-items: center; gap: 8px; }
        .btn-ghost:hover { border-color: var(--border); background: rgba(108,63,197,0.08); transform: translateY(-2px); }
        @media (max-width: 1024px) { .hero-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
