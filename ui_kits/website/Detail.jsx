const { Breadcrumb, Tabs, Tag, Button, Card, Icon, ProgressBar, ObraTimeline, Input, SectionHeading, BoomerangMask, Dialog, Toast } = window.SPLEngenhariaDesignSystem_c3487c;

function DetailScreen({ property, go }) {
  const p = property || PROPERTIES[0];
  const [tab, setTab] = React.useState("Visão geral");
  const [modal, setModal] = React.useState(false);
  const [sent, setSent] = React.useState(false);
  return (
    <main style={{ position: "relative" }}>
      <div style={{ position: "relative", height: 380, background: "var(--surface-muted)", display: "grid", placeItems: "center" }}>
        <span className="spl-eyebrow" style={{ color: "var(--spl-cinza-escuro)" }}>Foto do empreendimento</span>
        <div style={{ position: "absolute", inset: 0, background: "var(--scrim-bottom)" }} />
        <div style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", bottom: 32, width: "100%", maxWidth: "var(--max-content)", padding: "0 var(--gutter-page)" }}>
          <Breadcrumb items={["Home", "Nossos imóveis", p.name + " " + (p.kind || "")]} tone="inverse" />
          <div style={{ display: "flex", alignItems: "flex-end", gap: "var(--space-5)", marginTop: "var(--space-4)" }}>
            <div>
              <Tag tone="accent">{p.status}</Tag>
              <h1 style={{ marginTop: "var(--space-3)", fontSize: "var(--text-h1)", fontWeight: "var(--weight-extrabold)", letterSpacing: "var(--tracking-display)", color: "var(--spl-branco)" }}>{p.name} <span style={{ fontWeight: "var(--weight-light)" }}>{p.kind}</span></h1>
              <div style={{ display: "flex", gap: "var(--space-5)", marginTop: "var(--space-3)", color: "rgba(255,255,255,.85)", fontSize: "var(--text-sm)" }}>
                <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Icon name="map-pin" size={16} />{p.city}</span>
                {(p.attributes || []).map((a) => <span key={a.label} style={{ display: "flex", alignItems: "center", gap: 6 }}><Icon name={a.icon} size={16} />{a.label}</span>)}
              </div>
            </div>
            <Button variant="inverse" icon="calendar" style={{ marginLeft: "auto" }} onClick={() => setModal(true)}>Agendar visita</Button>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: "var(--max-content)", margin: "0 auto", padding: "var(--space-6) var(--gutter-page) var(--space-9)" }}>
        <Tabs items={["Visão geral", "Obras", "Plantas", "Localização"]} value={tab} onChange={setTab} />
        <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: "var(--space-7)", marginTop: "var(--space-6)" }}>
          <div>
            {tab === "Obras" ? (
              <Card>
                <ProgressBar label="Andamento geral da obra" value={62} />
                <div style={{ marginTop: "var(--space-6)" }}>
                  <ObraTimeline steps={[
                    { label: "Fundação", state: "done", detail: "Concluída em 03/2025" },
                    { label: "Estrutura", state: "current", detail: "62% concluído" },
                    { label: "Acabamento", state: "todo" },
                    { label: "Entrega", state: "todo", detail: "Previsão 2027" },
                  ]} />
                </div>
              </Card>
            ) : tab === "Plantas" ? (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-4)" }}>
                {["Planta 2 dorms. · 58 m²", "Planta 2 dorms. + suíte · 64 m²"].map((t) => (
                  <Card key={t} tone="subtle" style={{ display: "grid", placeItems: "center", height: 220 }}>
                    <span className="spl-eyebrow" style={{ color: "var(--spl-cinza-escuro)" }}>{t}</span>
                  </Card>
                ))}
              </div>
            ) : tab === "Localização" ? (
              <Card tone="subtle" style={{ display: "grid", placeItems: "center", height: 300 }}>
                <span className="spl-eyebrow" style={{ color: "var(--spl-cinza-escuro)" }}>Mapa · {p.city}</span>
              </Card>
            ) : (
              <div>
                <SectionHeading title="Um lugar para chamar de" accent="seu" description="Quem compra um SPL compra muito mais do que um sonho. Compra um lugar que é símbolo de toda a sua trajetória." />
                <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: "var(--space-4)", marginTop: "var(--space-6)" }}>
                  {[["ruler", "58 a 64 m² de área privativa"], ["bed-double", "2 dormitórios, opção com suíte"], ["car", "1 vaga de garagem coberta"], ["trees", "Área de lazer com praça central"]].map(([icon, text]) => (
                    <div key={text} style={{ display: "flex", gap: "var(--space-3)", alignItems: "center", fontSize: "var(--text-sm)" }}>
                      <Icon name={icon} size={20} color="var(--spl-azul-claro)" />{text}
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: "var(--space-6)" }}>
                  <BoomerangMask direction="ida" height={260} />
                </div>
              </div>
            )}
          </div>
          <Card style={{ alignSelf: "start", position: "sticky", top: "var(--space-5)" }}>
            <div className="spl-eyebrow" style={{ color: "var(--spl-azul-claro)" }}>Fale com um consultor</div>
            <h4 style={{ marginTop: "var(--space-3)" }}>Quer conhecer o {p.name}?</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)", marginTop: "var(--space-5)" }}>
              <Input label="Nome" placeholder="Seu nome" />
              <Input label="Telefone" placeholder="(19) 90000-0000" />
              <Button fullWidth iconAfter="arrow-right" onClick={() => setSent(true)}>Quero saber mais</Button>
            </div>
            {sent ? <div style={{ marginTop: "var(--space-4)" }}><Toast tone="success" title="Recebemos seu contato" message="Um consultor fala com você em até 1 dia útil." onClose={() => setSent(false)} /></div> : null}
          </Card>
        </div>
      </div>

      <Dialog open={modal} title="Agendar visita" description={"Escolha um horário para conhecer o " + p.name + "."} onClose={() => setModal(false)}
        footer={<><Button variant="ghost" onClick={() => setModal(false)}>Cancelar</Button><Button onClick={() => { setModal(false); setSent(true); }}>Confirmar</Button></>}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-4)" }}>
          <Input label="Data" placeholder="00/00/0000" />
          <Input label="Horário" placeholder="14:00" />
        </div>
      </Dialog>
    </main>
  );
}
window.DetailScreen = DetailScreen;