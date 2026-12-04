const { Logo, Boomerang, Input, Button, Checkbox } = window.SPLEngenhariaDesignSystem_c3487c;

function LoginScreen({ onEnter }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1.1fr .9fr", minHeight: "100vh" }}>
      <div style={{ position: "relative", background: "var(--spl-azul-medio)", color: "var(--text-inverse)", padding: "var(--space-8)", overflow: "hidden", display: "flex", flexDirection: "column" }}>
        <Boomerang direction="volta" size={460} color="rgba(255,255,255,.07)" style={{ position: "absolute", right: -80, bottom: -60 }} />
        <Logo variant="white" width={168} assetBase="../../assets" />
        <div style={{ marginTop: "auto", position: "relative" }}>
          <h1 style={{ fontSize: "var(--text-display-3)", fontWeight: "var(--weight-extrabold)", lineHeight: "var(--leading-display)", letterSpacing: "var(--tracking-display)", color: "var(--spl-branco)", maxWidth: "18ch" }}>
            Respeito pela sua <span style={{ color: "var(--spl-azul-claro)" }}>conquista.</span>
          </h1>
          <p style={{ marginTop: "var(--space-5)", maxWidth: "38ch", fontSize: "var(--text-md)", fontWeight: "var(--weight-light)", color: "rgba(255,255,255,.78)" }}>
            Acompanhe a obra, seus boletos e documentos do seu imóvel em um só lugar.
          </p>
        </div>
      </div>
      <div style={{ display: "grid", placeItems: "center", padding: "var(--space-7)", background: "var(--surface-page)" }}>
        <div style={{ width: 360 }}>
          <div className="spl-eyebrow" style={{ color: "var(--spl-azul-claro)" }}>Portal do cliente</div>
          <h2 style={{ marginTop: "var(--space-3)" }}>Entrar na sua conta</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)", marginTop: "var(--space-6)" }}>
            <Input label="CPF ou e-mail" icon="user" placeholder="000.000.000-00" defaultValue="maria.souza@email.com" />
            <Input label="Senha" icon="lock" type="password" defaultValue="123456" />
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <Checkbox label="Lembrar de mim" defaultChecked />
              <a href="#" onClick={(e) => e.preventDefault()} style={{ fontSize: "var(--text-sm)" }}>Esqueci minha senha</a>
            </div>
            <Button fullWidth iconAfter="arrow-right" onClick={onEnter}>Entrar</Button>
            <Button fullWidth variant="secondary" onClick={onEnter}>Primeiro acesso</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
window.LoginScreen = LoginScreen;