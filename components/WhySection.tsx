import SectionTag from "./SectionTag";

const cards = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#9B71E8" strokeWidth={2}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
    ),
    bg: "rgba(108,63,197,0.2)",
    title: "Escutar dores reais",
    text: "Os membros vivem a rotina da EJUDI e conseguem apontar gargalos que muitas vezes passam despercebidos pela liderança.",
    delay: "",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2DDBB4" strokeWidth={2}><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
    ),
    bg: "rgba(45,219,180,0.15)",
    title: "Construir soluções viáveis",
    text: "As equipes trabalham em propostas simples, aplicáveis e compatíveis com os recursos reais da instituição.",
    delay: "reveal-delay-1",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5BA4F5" strokeWidth={2}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>
    ),
    bg: "rgba(91,164,245,0.15)",
    title: "Gerar continuidade",
    text: "As ideias não terminam no evento. As melhores soluções são registradas e podem seguir para teste piloto dentro da EJUDI.",
    delay: "reveal-delay-2",
  },
];

export default function WhySection() {
  return (
    <section id="sobre" style={{ position: "relative", padding: "100px 5vw", background: "linear-gradient(180deg, var(--midnight) 0%, var(--navy) 100%)", overflow: "hidden" }}>
      <div className="blob blob-violet" style={{ width: 500, height: 500, top: -100, right: -100 } as React.CSSProperties} />
      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <SectionTag>Por que esse evento existe</SectionTag>
        <h2 className="section-title reveal">Inovação começa quando olhamos para dentro</h2>
        <p className="section-sub reveal reveal-delay-1">
          A inovação na EJUDI não precisa começar com uma grande tecnologia. Ela pode começar quando percebemos que alguns processos, comunicações e experiências podem funcionar melhor.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }} className="why-grid">
          {cards.map((c) => (
            <div key={c.title} className={`why-card reveal ${c.delay}`}>
              <div style={{ width: 52, height: 52, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", background: c.bg, marginBottom: 20 }}>
                {c.icon}
              </div>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .section-title { font-family: var(--font-display); font-size: clamp(28px,4vw,44px); font-weight: 700; line-height: 1.15; letter-spacing: -0.03em; color: var(--off-white); margin-bottom: 16px; }
        .section-sub { font-size: 17px; color: var(--muted); max-width: 600px; line-height: 1.7; margin-bottom: 56px; }
        .why-card { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 32px 28px; transition: transform 0.25s, box-shadow 0.25s, border-color 0.25s; cursor: default; }
        .why-card:hover { transform: translateY(-6px); box-shadow: 0 16px 40px rgba(108,63,197,0.2); border-color: rgba(108,63,197,0.5); }
        .why-card h3 { font-family: var(--font-display); font-size: 18px; font-weight: 700; color: var(--off-white); margin-bottom: 10px; letter-spacing: -0.02em; }
        .why-card p { font-size: 15px; color: var(--muted); line-height: 1.7; }
        @media (max-width: 768px) { .why-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
