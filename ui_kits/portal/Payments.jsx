const { Card, Tag, Button, Icon, Toast, Select } = window.SPLEngenhariaDesignSystem_c3487c;

const ROWS = [
  { n: "Parcela 19/60", due: "10/09/2026", value: "R$ 3.078,40", state: "Em aberto" },
  { n: "Parcela 18/60", due: "10/08/2026", value: "R$ 3.078,40", state: "Pago" },
  { n: "Parcela 17/60", due: "10/07/2026", value: "R$ 3.041,10", state: "Pago" },
  { n: "Parcela 16/60", due: "10/06/2026", value: "R$ 3.041,10", state: "Pago" },
];

function PaymentsScreen() {
  const [toast, setToast] = React.useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-5)" }}>
      <div style={{ display: "flex", alignItems: "flex-end", gap: "var(--space-4)" }}>
        <div>
          <h2>Pagamentos</h2>
          <p style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)", marginTop: 4 }}>Botaniq Home · Torre 2, ap. 74</p>
        </div>
        <Select options={["2026", "2025"]} placeholder="2026" style={{ width: 140, marginLeft: "auto" }} />
        <Button variant="secondary" icon="download">Extrato</Button>
      </div>

      <Card padding="0" style={{ overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr auto", padding: "var(--space-4) var(--space-5)", background: "var(--surface-subtle)", borderBottom: "1px solid var(--border-subtle)", fontSize: "var(--text-xs)", letterSpacing: "var(--tracking-eyebrow)", textTransform: "uppercase", fontWeight: "var(--weight-semibold)", color: "var(--text-muted)" }}>
          <span>Parcela</span><span>Vencimento</span><span>Valor</span><span>Situação</span><span />
        </div>
        {ROWS.map((r, i) => (
          <div key={r.n} style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr auto", alignItems: "center", padding: "var(--space-4) var(--space-5)", borderBottom: i === ROWS.length - 1 ? "none" : "1px solid var(--border-subtle)", fontSize: "var(--text-sm)" }}>
            <span style={{ fontWeight: "var(--weight-semibold)", color: "var(--spl-azul-medio)" }}>{r.n}</span>
            <span>{r.due}</span>
            <span>{r.value}</span>
            <span><Tag tone={r.state === "Pago" ? "outline" : "highlight"}>{r.state}</Tag></span>
            <Button size="sm" variant={r.state === "Pago" ? "ghost" : "primary"} icon={r.state === "Pago" ? "file-text" : "download"} onClick={() => setToast(true)}>
              {r.state === "Pago" ? "Recibo" : "Boleto"}
            </Button>
          </div>
        ))}
      </Card>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-4)" }}>
        <Card tone="subtle" style={{ display: "flex", gap: "var(--space-4)", alignItems: "center" }}>
          <Icon name="qr-code" size={28} color="var(--spl-azul-medio)" />
          <div>
            <div style={{ fontWeight: "var(--weight-semibold)", color: "var(--spl-azul-medio)" }}>Pagar por Pix</div>
            <div style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>Baixa em até 1 hora útil.</div>
          </div>
          <Button size="sm" variant="secondary" style={{ marginLeft: "auto" }}>Gerar Pix</Button>
        </Card>
        <Card tone="subtle" style={{ display: "flex", gap: "var(--space-4)", alignItems: "center" }}>
          <Icon name="messages-square" size={28} color="var(--spl-azul-medio)" />
          <div>
            <div style={{ fontWeight: "var(--weight-semibold)", color: "var(--spl-azul-medio)" }}>Dúvida em uma parcela?</div>
            <div style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>Olho no olho, sempre. Fale com a gente.</div>
          </div>
          <Button size="sm" variant="secondary" style={{ marginLeft: "auto" }}>Abrir chamado</Button>
        </Card>
      </div>

      {toast ? <div style={{ position: "fixed", right: 24, bottom: 24, zIndex: 30 }}><Toast tone="success" title="Boleto baixado" message="Parcela 19/60 · vencimento 10/09." onClose={() => setToast(false)} /></div> : null}
    </div>
  );
}
window.PaymentsScreen = PaymentsScreen;