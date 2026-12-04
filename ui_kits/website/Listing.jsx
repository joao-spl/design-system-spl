const { SectionHeading, PropertyCard, Select, Input, Tag, Breadcrumb, Button } = window.SPLEngenhariaDesignSystem_c3487c;

function ListingScreen({ go }) {
  const [status, setStatus] = React.useState("Todos");
  const list = status === "Todos" ? PROPERTIES : PROPERTIES.filter((p) => p.status === status);
  return (
    <main style={{ maxWidth: "var(--max-content)", margin: "0 auto", padding: "var(--space-7) var(--gutter-page) var(--space-9)" }}>
      <Breadcrumb items={["Home", "Nossos imóveis"]} />
      <div style={{ marginTop: "var(--space-5)" }}>
        <SectionHeading eyebrow="Nossos imóveis" title="Encontre seu imóvel rápido e" accent="fácil" />
      </div>
      <div style={{ display: "flex", gap: "var(--space-3)", alignItems: "flex-end", marginTop: "var(--space-6)", flexWrap: "wrap" }}>
        <Input label="Buscar" icon="search" placeholder="Nome do empreendimento" style={{ flex: "1 1 240px" }} />
        <Select label="Cidade" options={["Paulínia", "Campinas", "Sumaré"]} placeholder="Todas as cidades" style={{ width: 200 }} />
        <Select label="Dormitórios" options={["2 Dorms.", "3 Dorms."]} placeholder="Qualquer" style={{ width: 180 }} />
      </div>
      <div style={{ display: "flex", gap: "var(--space-2)", marginTop: "var(--space-5)" }}>
        {["Todos", "Lançamento", "Em obras", "Entregue"].map((s) => (
          <button key={s} onClick={() => setStatus(s)} style={{ border: "none", background: "none", padding: 0, cursor: "pointer" }}>
            <Tag tone={status === s ? "navy" : "outline"}>{s}</Tag>
          </button>
        ))}
        <span style={{ marginLeft: "auto", fontSize: "var(--text-sm)", color: "var(--text-muted)" }}>{list.length} empreendimentos</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "var(--space-5)", marginTop: "var(--space-6)" }}>
        {list.map((p) => <PropertyCard key={p.name} {...p} onClick={() => go("detail", p)} />)}
      </div>
      <div style={{ display: "flex", justifyContent: "center", marginTop: "var(--space-7)" }}>
        <Button variant="secondary" iconAfter="plus">Carregar mais</Button>
      </div>
    </main>
  );
}
window.ListingScreen = ListingScreen;