const { Card, Tag, Icon, Button, ProgressBar, ObraTimeline, StatBlock, Tabs } = window.SPLEngenhariaDesignSystem_c3487c;

function DashboardScreen({ go }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
      <Card tone="navy" cut style={{ display: "flex", alignItems: "center", gap: "var(--space-6)" }}>
        <div>
          <Tag tone="accent">Em obras</Tag>
          <h2 style={{ marginTop: "var(--space-3)", color: "var(--spl-branco)" }}>Botaniq Home · Torre 2, ap. 74</h2>
          <div style={{ display: "flex", gap: "var(--space-5)", marginTop: "var(--space-3)", fontSize: "var(--text-sm)", color: "rgba(255,255,255,.78)" }}>
            <span style={{ display: "flex", gap: 6, alignItems: "center" }}><Icon name="map-pin" size={15} />Paulínia · SP</span>
            <span style={{ display: "flex", gap: 6, alignItems: "center" }}><Icon name="key-round" size={15} />Entrega prevista 2027</span>
          </div>
        </div>
        <div style={{ marginLeft: "auto", width: 260 }}>
          <ProgressBar label="Andamento da obra" value={62} />
        </div>
      </Card>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "var(--space-4)" }}>
        {[["Próxima parcela", "10/09", "receipt"], ["Saldo devedor", "R$ 184.500", "wallet"], ["Parcelas pagas", "18 de 60", "check-circle"], ["Documentos", "7 arquivos", "folder"]].map(([label, value, icon]) => (
          <Card key={label}>
            <Icon name={icon} size={20} color="var(--spl-azul-claro)" />
            <div style={{ marginTop: "var(--space-3)", fontSize: "var(--text-h3)", fontWeight: "var(--weight-extrabold)", color: "var(--spl-azul-medio)", letterSpacing: "-.02em" }}>{value}</div>
            <div style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>{label}</div>
          </Card>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: "var(--space-5)" }}>
        <Card>
          <div style={{ display: "flex", alignItems: "center" }}>
            <h4>Andamento da obra</h4>
            <Button size="sm" variant="ghost" iconAfter="arrow-right" style={{ marginLeft: "auto" }}>Ver fotos</Button>
          </div>
          <div style={{ marginTop: "var(--space-5)" }}>
            <ObraTimeline steps={[
              { label: "Fundação", state: "done", detail: "Concluída em 03/2025" },
              { label: "Estrutura", state: "current", detail: "62% concluído · atualizado em 08/2026" },
              { label: "Acabamento", state: "todo" },
              { label: "Vistoria e entrega", state: "todo", detail: "Previsão 2027" },
            ]} />
          </div>
        </Card>
        <Card>
          <h4>Avisos</h4>
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)", marginTop: "var(--space-5)" }}>
            {[["Nova atualização de obra", "Fotos de agosto disponíveis", "camera"], ["Boleto de setembro", "Vence em 10/09", "receipt"], ["Assembleia de condôminos", "12/09 às 19h, online", "users"]].map(([t, s, icon]) => (
              <div key={t} style={{ display: "flex", gap: "var(--space-3)", paddingBottom: "var(--space-4)", borderBottom: "1px solid var(--border-subtle)" }}>
                <Icon name={icon} size={18} color="var(--spl-azul-claro)" style={{ marginTop: 2 }} />
                <div>
                  <div style={{ fontSize: "var(--text-sm)", fontWeight: "var(--weight-semibold)", color: "var(--spl-azul-medio)" }}>{t}</div>
                  <div style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>{s}</div>
                </div>
              </div>
            ))}
          </div>
          <Button size="sm" variant="secondary" fullWidth style={{ marginTop: "var(--space-2)" }} onClick={() => go("Pagamentos")}>Ir para pagamentos</Button>
        </Card>
      </div>
    </div>
  );
}
window.DashboardScreen = DashboardScreen;