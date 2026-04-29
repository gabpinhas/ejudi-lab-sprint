"use client";
import { useState } from "react";
import SectionTag from "./SectionTag";

const risks = [
  {
    title: "Baixa adesão dos membros",
    prevention: "Divulgação antecipada com mensagem personalizada e engajamento via lideranças.",
    contingency: "Evento funciona com menor número de equipes. Mínimo viável: 2 equipes e 6 participantes.",
  },
  {
    title: "Pouco tempo para organização",
    prevention: "Cronograma de 30 dias com responsáveis definidos por frente.",
    contingency: "Simplificar a programação e priorizar as sprints. Reduzir para 3 etapas se necessário.",
  },
  {
    title: "Falta de apoio de outros setores",
    prevention: "Comunicação prévia com diretores e líderes sobre o objetivo do evento.",
    contingency: "Evento acontece com a Diretoria de Inovação conduzindo todos os papéis.",
  },
  {
    title: "Problemas com sala, internet ou projetor",
    prevention: "Checagem do espaço e equipamentos na semana anterior ao evento.",
    contingency: "Canvas impresso como backup. Wi-Fi compartilhado via celular. Espaço alternativo mapeado.",
  },
  {
    title: "Soluções muito genéricas ou inviáveis",
    prevention: "Perguntas orientadoras no canvas e facilitação ativa durante as sprints.",
    contingency: "Facilitador intervém e redireciona a equipe: :O que vocês podem testar amanhã?"
  },
  {
    title: "Falta de continuidade após o evento",
    prevention: "Radar de Inovação e registro das soluções com responsável definido já no dia do evento.",
    contingency: "Relatório enviado para cogestão na semana seguinte. Ponto de pauta na próxima reunião geral.",
  },
];

export default function RisksSection() {
  const [open, setOpen] = useState<number | null>(null);

  const toggle = (i: number) => setOpen(open === i ? null : i);

  return (
    <section id="riscos" style={{ position: "relative", padding: "100px 5vw", background: "var(--midnight)", overflow: "hidden" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <SectionTag>Gestão de riscos</SectionTag>
        <h2 className="section-title reveal">Preparados para o que pode dar errado</h2>
        <p className="section-sub reveal reveal-delay-1">
          Antecipar riscos é parte do processo. Para cada problema possível, já existe um plano de contingência.
        </p>

        <div className="reveal reveal-delay-2" style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 800, margin: "0 auto" }}>
          {risks.map((r, i) => (
            <div key={i} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 10, overflow: "hidden" }}>
              <button
                onClick={() => toggle(i)}
                aria-expanded={open === i}
                style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 24px", cursor: "pointer", background: "transparent", border: "none", color: "inherit", textAlign: "left", transition: "background 0.2s" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "var(--surface2)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 15, fontWeight: 500, color: "var(--off-white)" }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--violet-light)", flexShrink: 0, display: "block" }} />
                  {r.title}
                </div>
                <span style={{ color: "var(--muted2)", transition: "transform 0.25s", transform: open === i ? "rotate(180deg)" : "rotate(0deg)", display: "flex" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><polyline points="6 9 12 15 18 9"/></svg>
                </span>
              </button>

              {open === i && (
                <div style={{ padding: "0 24px 20px" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 4 }} className="risk-cols">
                    <div>
                      <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--mint)", fontWeight: 600, marginBottom: 4 }}>Prevenção</div>
                      <div style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.6 }}>{r.prevention}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--mint)", fontWeight: 600, marginBottom: 4 }}>Contingência</div>
                      <div style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.6 }}>{r.contingency}</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 600px) { .risk-cols { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
