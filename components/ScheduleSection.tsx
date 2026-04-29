import SectionTag from "./SectionTag";

const weeks = [
  { label: "Semana 01", title: "Planejamento e diagnóstico", text: "Definição do objetivo, público, data, formato, indicadores de sucesso e criação do formulário de dores internas." },
  { label: "Semana 02", title: "Estruturação da experiência", text: "Análise das respostas coletadas, agrupamento das dores, criação do roteiro, canvas da dinâmica e critérios de avaliação." },
  { label: "Semana 03", title: "Comunicação e preparação", text: "Divulgação do convite oficial, envio de lembretes, confirmação dos participantes e teste das ferramentas e ambiente." },
  { label: "Semana 04", title: "Execução e pós-evento", text: "Realização do evento, condução das equipes, coleta de feedback, relatório final e encaminhamento da melhor solução para teste." },
];

const agenda = [
  { time: "18h00", title: "Check-in e recepção", desc: "Chegada e ambientação dos participantes", accent: false },
  { time: "18h15", title: "Abertura", desc: "Contexto do evento e alinhamento com os participantes", accent: false },
  { time: "18h30", title: "Apresentação das dores internas", desc: "Exposição das dores coletadas pelo formulário", accent: false },
  { time: "18h45", title: "Formação das equipes", desc: "Organização dos grupos por afinidade ou sorteio", accent: false },
  { time: "19h00", title: "Sprint 01 — Definição da dor", desc: "Cada equipe escolhe e aprofunda o problema que vai resolver", accent: true },
  { time: "19h30", title: "Sprint 02 — Análise de causas", desc: "Mapeamento das causas raiz e público afetado", accent: true },
  { time: "20h00", title: "Sprint 03 — Construção da solução", desc: "Desenvolvimento da proposta e esboço do protótipo", accent: true },
  { time: "20h45", title: "Preparação dos pitches", desc: "Organização e ensaio das apresentações", accent: false },
  { time: "21h00", title: "Apresentação das soluções", desc: "Cada equipe apresenta sua proposta para todos", accent: false, mint: true },
  { time: "21h30", title: "Avaliação e reconhecimento", desc: "Votação dos critérios e reconhecimento das equipes", accent: false, mint: true },
  { time: "21h45", title: "Feedback e encerramento", desc: "Coleta de NPS, próximos passos e encerramento", accent: false },
];

export default function ScheduleSection() {
  return (
    <>
      <section id="cronograma" style={{ position: "relative", padding: "100px 5vw", background: "var(--navy)", overflow: "hidden" }}>
        <div className="blob blob-magenta" style={{ width: 400, height: 400, top: 100, right: -100 } as React.CSSProperties} />
        <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <SectionTag>Cronograma</SectionTag>
          <h2 className="section-title reveal">30 dias do planejamento à execução</h2>
          <p className="section-sub reveal reveal-delay-1">Uma linha do tempo estruturada para garantir que tudo aconteça com qualidade, mesmo com recursos enxutos.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }} className="weeks-grid">
            {weeks.map((w, i) => (
              <div key={w.label} className={`week-card week-card-${i + 1} reveal reveal-delay-${i}`}>
                <div className={`week-label wl-${i + 1}`}>{w.label}</div>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            ))}
          </div>
        </div>
        <style>{`
          .week-card { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 28px 24px; position: relative; overflow: hidden; transition: transform 0.25s, box-shadow 0.25s; }
          .week-card:hover { transform: translateY(-6px); box-shadow: 0 16px 40px rgba(108,63,197,0.2); }
          .week-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px; }
          .week-card-1::before { background: var(--violet); }
          .week-card-2::before { background: var(--magenta); }
          .week-card-3::before { background: var(--sky); }
          .week-card-4::before { background: var(--mint); }
          .week-label { font-size: 11px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 12px; }
          .wl-1 { color: var(--violet-light); } .wl-2 { color: #E88FD0; } .wl-3 { color: var(--sky); } .wl-4 { color: var(--mint); }
          .week-card h3 { font-family: var(--font-display); font-size: 16px; font-weight: 700; color: var(--off-white); margin-bottom: 10px; }
          .week-card p { font-size: 14px; color: var(--muted); line-height: 1.65; }
          @media (max-width: 1024px) { .weeks-grid { grid-template-columns: repeat(2,1fr) !important; } }
          @media (max-width: 768px) { .weeks-grid { grid-template-columns: 1fr !important; } }
        `}</style>
      </section>

      <section id="programacao" style={{ position: "relative", padding: "100px 5vw", background: "var(--midnight)", overflow: "hidden" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <SectionTag>Programação</SectionTag>
          <h2 className="section-title reveal">A noite da sprint</h2>
          <p className="section-sub reveal reveal-delay-1" style={{ marginBottom: 40 }}>Em menos de 4 horas, a EJUDI passa do diagnóstico à apresentação de soluções concretas.</p>
          <div className="agenda-list reveal reveal-delay-1">
            {agenda.map((a) => (
              <div key={a.time} className="agenda-item">
                <div style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 700, color: "var(--violet-light)", minWidth: 60, flexShrink: 0, lineHeight: 1, marginTop: 2 }}>{a.time}</div>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: (a as any).mint ? "var(--mint)" : a.accent ? "var(--violet-light)" : "var(--violet)", flexShrink: 0, marginTop: 8 }} />
                <div>
                  <strong style={{ color: "var(--off-white)", fontWeight: 500, display: "block", marginBottom: 2 }}>{a.title}</strong>
                  <span style={{ fontSize: 15, color: "var(--muted)" }}>{a.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <style>{`
          .agenda-list { display: flex; flex-direction: column; gap: 4px; max-width: 720px; margin: 0 auto; }
          .agenda-item { display: flex; align-items: flex-start; gap: 24px; padding: 18px 24px; border-radius: 10px; transition: background 0.2s; cursor: default; }
          .agenda-item:hover { background: var(--surface); }
        `}</style>
      </section>
    </>
  );
}
