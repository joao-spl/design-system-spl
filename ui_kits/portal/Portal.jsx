const { SidebarNav, Icon, IconButton, Logo, Switch } = window.SPLEngenhariaDesignSystem_c3487c;

const ITEMS = [
  { label: "Meu imóvel", icon: "building-2" },
  { label: "Pagamentos", icon: "receipt" },
  { label: "Documentos", icon: "folder" },
  { label: "Obras", icon: "hard-hat" },
  { label: "Atendimento", icon: "messages-square" },
];

function Portal() {
  const [logged, setLogged] = React.useState(false);
  const [screen, setScreen] = React.useState("Meu imóvel");
  if (!logged) return <LoginScreen onEnter={() => setLogged(true)} />;
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <SidebarNav items={ITEMS} active={screen} assetBase="../../assets" onNavigate={setScreen}
        footer={<div style={{ padding: "var(--space-3)", borderTop: "1px solid rgba(255,255,255,.15)" }}>
          <Switch label="Avisos por WhatsApp" defaultChecked style={{ color: "rgba(255,255,255,.72)" }} />
          <button onClick={() => setLogged(false)} style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 14, background: "none", border: "none", color: "rgba(255,255,255,.6)", fontSize: "var(--text-sm)", fontFamily: "var(--font-core)", cursor: "pointer" }}>
            <Icon name="log-out" size={16} />Sair
          </button>
        </div>} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <header style={{ display: "flex", alignItems: "center", gap: "var(--space-4)", height: 76, padding: "0 var(--space-7)", background: "var(--surface-card)", borderBottom: "1px solid var(--border-subtle)" }}>
          <div>
            <div className="spl-eyebrow" style={{ color: "var(--spl-azul-claro)" }}>Portal do cliente</div>
            <div style={{ fontSize: "var(--text-md)", fontWeight: "var(--weight-semibold)", color: "var(--spl-azul-medio)" }}>Olá, Maria</div>
          </div>
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
            <IconButton icon="bell" aria-label="Avisos" />
            <IconButton icon="help-circle" aria-label="Ajuda" />
            <div style={{ display: "grid", placeItems: "center", width: 40, height: 40, borderRadius: "var(--radius-pill)", background: "var(--spl-azul-medio)", color: "#fff", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-sm)" }}>MS</div>
          </div>
        </header>
        <main style={{ padding: "var(--space-6) var(--space-7) var(--space-8)" }}>
          {screen === "Pagamentos" ? <PaymentsScreen /> : screen === "Documentos" ? <DocumentsScreen /> : <DashboardScreen go={setScreen} />}
        </main>
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(<Portal />);