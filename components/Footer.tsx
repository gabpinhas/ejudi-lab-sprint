export default function Footer() {
  return (
    <footer
      style={{ background: "var(--midnight)", borderTop: "1px solid var(--border2)", padding: "40px 5vw", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, textAlign: "center" }}
    >
      <div style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 800, color: "var(--violet-light)" }}>
        EJUDI Lab Sprint
      </div>
      <p style={{ fontSize: 13, color: "var(--muted2)" }}>Diretoria de Inovação</p>
      <p style={{ fontSize: 13, color: "var(--muted2)" }}>Evento interno de cultura de inovação</p>
      <p style={{ fontSize: 13, color: "var(--muted2)", marginTop: 4 }}>© {new Date().getFullYear()} EJUDI</p>
    </footer>
  );
}
