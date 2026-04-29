export default function SectionTag({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 12, fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--mint)", marginBottom: 20 }}>
      <span style={{ display: "block", width: 24, height: 2, background: "var(--mint)", borderRadius: 2 }} />
      {children}
    </div>
  );
}
