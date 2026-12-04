const { SectionHeading, StatBlock, Card, Boomerang, BoomerangMask, Icon, Button } = window.SPLEngenhariaDesignSystem_c3487c;

function InstitucionalScreen() {
  return (
    <main>
      <section style={{ position: "relative", background: "var(--spl-azul-medio)", color: "var(--text-inverse)", overflow: "hidden", paddingTop: 88 }}>
        <Boomerang direction="volta" size={480} color="rgba(255,255,255,.07)" style={{ position: "absolute", right: -40, top: -60 }} />
        <div style={{ position: "relative", maxWidth: "var(--max-content)", margin: "0 auto", padding: "var(--space-9) var(--gutter-page)" }}>
          <div className="spl-eyebrow" style={{ color: "var(--spl-azul-claro)" }}>Manifesto</div>
          <h1 style={{ marginTop: "var(--space-4)", maxWidth: "22ch", fontSize: "var(--text-display-2)", fontWeight: "var(--weight-extrabold)", lineHeight: "var(--leading-display)", letterSpacing: "var(--tracking-display)" }}>
            O movimento que <span style={{ color: "var(--spl-azul-claro)" }}>transforma.</span>
          </h1>
          <p style={{ marginTop: "var(--space-6)", maxWidth: "56ch", fontSize: "var(--text-lg)", fontWeight: "var(--weight-light)", color: "rgba(255,255,255,.8)" }}>
            A gente sempre diz que é o movimento que transforma. É ele que é capaz de realizar sonhos e mudar de verdade a vida de alguém. Na SPL, o movimento é sempre na mesma direção.
          </p>
        </div>
      </section>

      <section style={{ maxWidth: "var(--max-content)", margin: "0 auto", padding: "var(--space-9) var(--gutter-page)", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-8)", alignItems: "center" }}>
        <BoomerangMask direction="volta" height={360} />
        <div>
          <SectionHeading eyebrow="Plataforma do respeito" title="Respeito pela sua" accent="história" description="Marca com um posicionamento proprietário: promessa, visão de futuro e comprometimento." />
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)", marginTop: "var(--space-6)" }}>
            {[["Respeito pela sua história", "Promessa · visão de futuro · comprometimento"], ["Respeito pelas pessoas", "Cultura · time · marca empregadora"], ["Respeito pela sua conquista", "Produto · qualidade · entrega no prazo"]].map(([t, s]) => (
              <div key={t} style={{ display: "flex", gap: "var(--space-4)", alignItems: "flex-start", paddingBottom: "var(--space-4)", borderBottom: "1px solid var(--border-subtle)" }}>
                <Icon name="check" size={18} color="var(--spl-azul-claro)" style={{ marginTop: 3 }} />
                <div>
                  <div style={{ fontWeight: "var(--weight-semibold)", color: "var(--spl-azul-medio)" }}>{t}</div>
                  <div style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)" }}>{s}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "var(--surface-subtle)" }}>
        <div style={{ maxWidth: "var(--max-content)", margin: "0 auto", padding: "var(--space-9) var(--gutter-page)" }}>
          <SectionHeading eyebrow="Faça parte" title="Vem construir com a" accent="gente" align="center" style={{ textAlign: "center", marginInline: "auto" }} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "var(--space-5)", marginTop: "var(--space-7)" }}>
            <StatBlock value="+40" label="anos de história" align="center" />
            <StatBlock value="12" label="empreendimentos entregues" align="center" tone="accent" />
            <StatBlock value="2.400" label="famílias atendidas" align="center" />
            <StatBlock value="98%" label="entregas no prazo" align="center" tone="accent" />
          </div>
          <div style={{ display: "flex", justifyContent: "center", marginTop: "var(--space-7)" }}>
            <Button iconAfter="arrow-right">Ver vagas abertas</Button>
          </div>
        </div>
      </section>
    </main>
  );
}
window.InstitucionalScreen = InstitucionalScreen;