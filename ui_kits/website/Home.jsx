const { SectionHeading, Button, Card, StatBlock, Tag, Icon, Boomerang, BoomerangMask, SearchBar, PropertyCard } = window.SPLEngenhariaDesignSystem_c3487c;

function Hero({ onSearch }) {
  return (
    <section style={{ position: "relative", background: "var(--spl-azul-medio)", overflow: "hidden", paddingTop: 88, paddingBottom: 96 }}>
      <Boomerang direction="volta" size={520} color="rgba(255,255,255,.06)" style={{ position: "absolute", right: -60, top: -40 }} />
      <div style={{ position: "relative", maxWidth: "var(--max-content)", margin: "0 auto", padding: "72px var(--gutter-page) 0", display: "grid", gridTemplateColumns: "1.05fr .95fr", gap: "var(--space-8)", alignItems: "center" }}>
        <div>
          <div className="spl-eyebrow" style={{ color: "var(--spl-azul-claro)" }}>Encontre seu imóvel rápido e fácil</div>
          <h1 style={{ marginTop: "var(--space-4)", fontSize: "var(--text-display-2)", fontWeight: "var(--weight-extrabold)", lineHeight: "var(--leading-display)", letterSpacing: "var(--tracking-display)", color: "var(--spl-branco)" }}>
            Respeito pela<br />sua <span style={{ color: "var(--spl-azul-claro)" }}>história.</span>
          </h1>
          <p style={{ marginTop: "var(--space-5)", maxWidth: "42ch", fontSize: "var(--text-lg)", fontWeight: "var(--weight-light)", color: "rgba(255,255,255,.8)" }}>
            Produtos e serviços imobiliários nos quais você pode confiar. Um passo de cada vez, sempre do nosso tamanho.
          </p>
          <div style={{ display: "flex", gap: "var(--space-3)", marginTop: "var(--space-6)" }}>
            <Button variant="inverse" iconAfter="arrow-right" onClick={onSearch}>Ver todos os imóveis</Button>
            <Button variant="ghost" style={{ color: "var(--spl-branco)", borderColor: "rgba(255,255,255,.4)" }}>Nossa história</Button>
          </div>
        </div>
        <div style={{ position: "relative" }}>
          <BoomerangMask direction="ida" height={340} />
          <Card style={{ position: "absolute", left: -24, bottom: -28, width: 260 }}>
            <Tag tone="accent">Lançamento</Tag>
            <div style={{ marginTop: "var(--space-3)", fontSize: "var(--text-h4)", fontWeight: "var(--weight-bold)", color: "var(--text-strong)" }}>Botaniq Home</div>
            <div style={{ display: "flex", gap: "var(--space-4)", marginTop: "var(--space-2)", fontSize: "var(--text-sm)", color: "var(--text-muted)" }}>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Icon name="map-pin" size={14} color="var(--spl-azul-claro)" />Paulínia</span>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Icon name="bed-double" size={14} color="var(--spl-azul-claro)" />2 Dorms.</span>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

function HomeScreen({ go }) {
  return (
    <main>
      <Hero onSearch={() => go("Nossos imóveis")} />
      <div style={{ maxWidth: "var(--max-content)", margin: "-44px auto 0", padding: "0 var(--gutter-page)", position: "relative", zIndex: 2 }}>
        <SearchBar filters={[{ label: "Selecione cidade", options: ["Paulínia", "Campinas", "Sumaré"] }, { label: "Status", options: ["Lançamento", "Em obras", "Entregue"] }]} onAction={() => go("Nossos imóveis")} />
      </div>

      <section style={{ maxWidth: "var(--max-content)", margin: "0 auto", padding: "var(--space-9) var(--gutter-page)" }}>
        <div style={{ display: "flex", alignItems: "flex-end", gap: "var(--space-6)" }}>
          <SectionHeading eyebrow="Nossos imóveis" title="O movimento que" accent="transforma" description="Projetos pensados para entregar a melhor qualidade possível, respeitando a história de quem vai morar." />
          <Button variant="secondary" iconAfter="arrow-right" style={{ marginLeft: "auto", flex: "0 0 auto" }} onClick={() => go("Nossos imóveis")}>Ver todos</Button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "var(--space-5)", marginTop: "var(--space-7)" }}>
          {PROPERTIES.slice(0, 3).map((p) => <PropertyCard key={p.name} {...p} onClick={() => go("detail", p)} />)}
        </div>
      </section>

      <section style={{ background: "var(--surface-inverse-deep)", color: "var(--text-inverse)", position: "relative", overflow: "hidden" }}>
        <Boomerang direction="ida" size={420} color="rgba(20,156,216,.12)" style={{ position: "absolute", left: -80, bottom: -80 }} />
        <div style={{ position: "relative", maxWidth: "var(--max-content)", margin: "0 auto", padding: "var(--space-9) var(--gutter-page)", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-8)", alignItems: "center" }}>
          <SectionHeading eyebrow="Institucional" tone="inverse" title="A gente tem um compromisso com quem" accent="confia na gente" description="Sinceridade, honestidade e olho no olho. Foi assim que chegamos até aqui e não vamos abrir mão disso." />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-6)" }}>
            <StatBlock value="+40" label="anos de história" tone="inverse" />
            <StatBlock value="12" label="empreendimentos entregues" tone="inverse" />
            <StatBlock value="2.400" label="famílias atendidas" tone="inverse" />
            <StatBlock value="3" label="cidades na região de Campinas" tone="inverse" />
          </div>
        </div>
      </section>

      <section style={{ maxWidth: "var(--max-content)", margin: "0 auto", padding: "var(--space-9) var(--gutter-page)", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "var(--space-5)" }}>
        {[
          { icon: "handshake", title: "Do bem", text: "Tudo que a gente se propõe, a gente faz bem feito." },
          { icon: "footprints", title: "Pé no chão", text: "Os pés sempre firmes no chão para dar o próximo salto." },
          { icon: "smile", title: "Bem humorada", text: "Tudo fica mais fácil quando a gente tá de bom humor." },
          { icon: "shield-check", title: "Comprometida", text: "A gente tem um compromisso com quem confia na gente." },
        ].map((a) => (
          <Card key={a.title} tone="subtle">
            <Icon name={a.icon} size={26} color="var(--spl-azul-claro)" />
            <h4 style={{ marginTop: "var(--space-4)" }}>{a.title}</h4>
            <p style={{ marginTop: "var(--space-2)", fontSize: "var(--text-sm)", fontWeight: "var(--weight-light)", color: "var(--text-muted)" }}>{a.text}</p>
          </Card>
        ))}
      </section>
    </main>
  );
}
window.HomeScreen = HomeScreen;