"use client";
import { useEffect, useRef, useState } from "react";
import SectionTag from "./SectionTag";

const data = [
  { value: 60, suffix: "%+", label: "de participação dos membros convidados" },
  { value: 20, suffix: "+", label: "dores internas coletadas antes do evento" },
  { value: 4, suffix: "+", label: "soluções apresentadas no pitch final" },
  { value: 70, suffix: "+", label: "de NPS entre os participantes" },
  { value: null, display: "1", suffix: "", label: "solução encaminhada para teste piloto real" },
  { value: null, display: "15", suffix: " dias", label: "até o início do teste piloto pós-evento" },
];

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        let current = 0;
        const step = Math.ceil(target / 40);
        const timer = setInterval(() => {
          current = Math.min(current + step, target);
          setCount(current);
          if (current >= target) clearInterval(timer);
        }, 35);
      }
    }, { threshold: 0.5 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function IndicatorsSection() {
  return (
    <section id="indicadores" style={{ position: "relative", padding: "100px 5vw", background: "var(--midnight)", overflow: "hidden" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <SectionTag>Indicadores de sucesso</SectionTag>
        <h2 className="section-title reveal">O que vamos medir</h2>
        <p className="section-sub reveal reveal-delay-1">Cada meta foi definida para ser alcançável, mas significativa. O Lab Sprint só é bem-sucedido se gerar participação real e continuidade.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }} className="ind-grid">
          {data.map((d, i) => (
            <div key={i} className={`indicator-card reveal reveal-delay-${i}`}>
              <span style={{ fontFamily: "var(--font-display)", fontSize: "clamp(36px,5vw,52px)", fontWeight: 800, letterSpacing: "-0.04em", background: "linear-gradient(135deg, var(--violet-light), var(--mint))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", display: "block", marginBottom: 8 }}>
                {d.value !== null && d.value !== undefined
                  ? <Counter target={d.value} suffix={d.suffix} />
                  : `${d.display}${d.suffix}`}
              </span>
              <span style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.5 }}>{d.label}</span>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .indicator-card { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 32px 28px; text-align: center; transition: transform 0.25s, box-shadow 0.25s, border-color 0.25s; cursor: default; }
        .indicator-card:hover { transform: translateY(-6px); box-shadow: 0 16px 40px rgba(108,63,197,0.18); border-color: rgba(108,63,197,0.4); }
        @media (max-width: 768px) { .ind-grid { grid-template-columns: repeat(2,1fr) !important; } }
        @media (max-width: 480px) { .ind-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
