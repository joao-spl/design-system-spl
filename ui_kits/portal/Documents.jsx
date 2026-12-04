const { Card, Button, Icon, Input, Tag } = window.SPLEngenhariaDesignSystem_c3487c;

const FILES = [
  { name: "Contrato de compra e venda", kind: "PDF · 2,4 MB", date: "12/03/2025", tag: "Contrato" },
  { name: "Memorial descritivo", kind: "PDF · 1,1 MB", date: "12/03/2025", tag: "Projeto" },
  { name: "Planta do ap. 74", kind: "PDF · 780 KB", date: "12/03/2025", tag: "Projeto" },
  { name: "Cronograma de obra 2026", kind: "PDF · 320 KB", date: "02/2026", tag: "Obra" },
  { name: "Informe de rendimentos 2025", kind: "PDF · 210 KB", date: "01/2026", tag: "Financeiro" },
];

function DocumentsScreen() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-5)" }}>
      <div style={{ display: "flex", alignItems: "flex-end", gap: "var(--space-4)" }}>
        <div><h2>Documentos</h2><p style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)", marginTop: 4 }}>Tudo que a gente assinou junto, guardado com respeito.</p></div>
        <Input icon="search" placeholder="Buscar documento" style={{ width: 260, marginLeft: "auto" }} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: "var(--space-4)" }}>
        {FILES.map((d) => (
          <Card key={d.name} interactive style={{ display: "flex", gap: "var(--space-4)", alignItems: "center" }}>
            <div style={{ display: "grid", placeItems: "center", width: 44, height: 44, borderRadius: "var(--radius-sm)", background: "var(--spl-azul-medio-06)" }}>
              <Icon name="file-text" size={20} color="var(--spl-azul-medio)" />
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: "var(--text-sm)", fontWeight: "var(--weight-semibold)", color: "var(--spl-azul-medio)" }}>{d.name}</div>
              <div style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>{d.kind} · {d.date}</div>
            </div>
            <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
              <Tag tone="outline">{d.tag}</Tag>
              <Button size="sm" variant="ghost" icon="download">Baixar</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
window.DocumentsScreen = DocumentsScreen;