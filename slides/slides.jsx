const { Logo, Boomerang, BoomerangMask, StatBlock, Tag, PropertyCard, Icon } = window.SPLEngenhariaDesignSystem_c3487c;
const A = "../assets";

const FRAME = { width: 1280, height: 720, position: "relative", overflow: "hidden", fontFamily: "var(--font-core)" };
const PAD = 88;

/** Slide 1 — capa institucional */
function TitleSlide() {
  return (
    <div style={{ ...FRAME, background: "var(--spl-azul-medio)", color: "var(--spl-branco)" }} data-screen-label="Capa">
      <Boomerang direction="volta" size={720} color="rgba(255,255,255,.06)" style={{ position: "absolute", right: -140, top: -100 }} />
      <div style={{ position: "absolute", inset: 0, padding: PAD, display: "flex", flexDirection: "column" }}>
        <Logo variant="white" width={200} assetBase={A} />
        <div style={{ marginTop: "auto" }}>
          <div className="spl-eyebrow" style={{ color: "var(--spl-azul-claro)" }}>Apresentação institucional · 2026</div>
          <h1 style={{ marginTop: 24, fontSize: 108, fontWeight: 800, lineHeight: .94, letterSpacing: "-.03em", maxWidth: "16ch" }}>
            Respeito pela<br />sua <span style={{ color: "var(--spl-azul-claro)" }}>história.</span>
          </h1>
        </div>
      </div>
    </div>
  );
}

/** Slide 2 — abertura de seção */
function SectionSlide({ number = "01", title = "Estratégia", text = "É ela que fundamenta toda a construção da marca, sendo o ponto de partida para entender a essência da SPL." }) {
  return (
    <div style={{ ...FRAME, background: "var(--spl-azul-escuro)", color: "var(--spl-branco)" }} data-screen-label="Seção">
      <Boomerang direction="ida" size={640} color="rgba(20,156,216,.14)" style={{ position: "absolute", left: -120, bottom: -140 }} />
      <div style={{ position: "absolute", inset: 0, padding: PAD, display: "grid", gridTemplateColumns: "1fr 1fr", alignItems: "end", gap: 64 }}>
        <div>
          <div style={{ fontSize: 120, fontWeight: 800, lineHeight: .8, color: "var(--spl-azul-claro)", letterSpacing: "-.04em" }}>{number}</div>
          <h2 style={{ marginTop: 28, fontSize: 72, fontWeight: 800, letterSpacing: "-.03em", color: "var(--spl-branco)" }}>{title}</h2>
        </div>
        <p style={{ fontSize: 26, fontWeight: 300, lineHeight: 1.5, color: "rgba(255,255,255,.78)", paddingBottom: 18 }}>{text}</p>
      </div>
    </div>
  );
}

/** Slide 3 — manifesto / citação (brandbook Exemplos p.50-52) */
function ManifestoSlide() {
  return (
    <div style={{ ...FRAME, background: "var(--spl-branco)" }} data-screen-label="Manifesto">
      <div style={{ position: "absolute", inset: 0, display: "grid", gridTemplateColumns: "1.15fr .85fr" }}>
        <div style={{ padding: PAD, display: "flex", flexDirection: "column" }}>
          <div className="spl-eyebrow" style={{ color: "var(--spl-azul-claro)" }}>Manifesto</div>
          <h2 style={{ marginTop: 22, fontSize: 84, fontWeight: 800, lineHeight: .96, letterSpacing: "-.03em", color: "var(--spl-azul-escuro)" }}>
            O movimento<br />que <span style={{ color: "var(--spl-azul-claro)" }}>transforma.</span>
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, marginTop: "auto" }}>
            <p style={{ fontSize: 20, fontWeight: 300, lineHeight: 1.55, color: "var(--text-body)" }}>A gente sempre diz que é o movimento que transforma. É ele que é capaz de realizar sonhos e mudar de verdade a vida de alguém.</p>
            <p style={{ fontSize: 20, fontWeight: 300, lineHeight: 1.55, color: "var(--text-body)" }}>Na SPL, o movimento é sempre na mesma direção. Olhamos pra frente e acreditamos em um futuro cada vez melhor.</p>
          </div>
          <Logo variant="duotone" width={150} assetBase={A} style={{ marginTop: 56 }} />
        </div>
        <div style={{ position: "relative", background: "var(--surface-muted)", display: "grid", placeItems: "center" }}>
          <span className="spl-eyebrow" style={{ color: "var(--spl-cinza-escuro)" }}>Foto consumidor</span>
          <Boomerang direction="volta" size={300} color="var(--spl-goiaba)" style={{ position: "absolute", left: -80, bottom: 70 }} />
        </div>
      </div>
    </div>
  );
}

/** Slide 4 — números */
function StatsSlide() {
  return (
    <div style={{ ...FRAME, background: "var(--surface-subtle)" }} data-screen-label="Números">
      <div style={{ position: "absolute", inset: 0, padding: PAD, display: "flex", flexDirection: "column" }}>
        <div className="spl-eyebrow" style={{ color: "var(--spl-azul-claro)" }}>A SPL em números</div>
        <h2 style={{ marginTop: 20, fontSize: 60, fontWeight: 800, letterSpacing: "-.03em", color: "var(--spl-azul-escuro)", maxWidth: "24ch" }}>
          Um passo de cada vez, sempre do <span style={{ color: "var(--spl-azul-claro)" }}>nosso tamanho.</span>
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 32, marginTop: "auto", paddingTop: 48, borderTop: "1px solid var(--border-default)" }}>
          <StatBlock value="+40" label="anos de história" />
          <StatBlock value="12" label="empreendimentos entregues" tone="accent" />
          <StatBlock value="2.400" label="famílias atendidas" />
          <StatBlock value="98%" label="entregas no prazo" tone="accent" />
        </div>
        <Logo variant="duotone" width={140} assetBase={A} style={{ marginTop: 44 }} />
      </div>
    </div>
  );
}

/** Slide 5 — produto / empreendimentos */
function ProductSlide() {
  return (
    <div style={{ ...FRAME, background: "var(--spl-branco)" }} data-screen-label="Empreendimentos">
      <div style={{ position: "absolute", inset: 0, padding: PAD, display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 32 }}>
          <div>
            <div className="spl-eyebrow" style={{ color: "var(--spl-azul-claro)" }}>Nossos imóveis</div>
            <h2 style={{ marginTop: 18, fontSize: 60, fontWeight: 800, letterSpacing: "-.03em", color: "var(--spl-azul-escuro)" }}>
              Produtos nos quais você pode <span style={{ color: "var(--spl-azul-claro)" }}>confiar.</span>
            </h2>
          </div>
          <Logo variant="duotone" width={140} assetBase={A} style={{ marginLeft: "auto" }} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 28, marginTop: 52 }}>
          <PropertyCard name="Botaniq" kind="Home" city="Paulínia" status="Lançamento" attributes={[{ icon: "bed-double", label: "2 Dorms." }]} />
          <PropertyCard name="Reserva SPL" kind="Residencial" city="Campinas" status="Em obras" attributes={[{ icon: "bed-double", label: "3 Dorms." }]} />
          <PropertyCard name="Alto da Mata" kind="Residencial" city="Paulínia" status="Entregue" attributes={[{ icon: "ruler", label: "92 m²" }]} />
        </div>
      </div>
    </div>
  );
}

/** Slide 6 — atributos da marca */
function AttributesSlide() {
  const items = [
    ["smile", "Bem humorada", "Tudo fica mais fácil quando a gente tá de bom humor."],
    ["handshake", "Do bem", "Tudo que a gente se propõe, a gente faz bem feito."],
    ["footprints", "Pé no chão", "Os pés sempre firmes no chão para dar o próximo salto."],
    ["shield-check", "Comprometida", "A gente tem um compromisso com quem confia na gente."],
  ];
  return (
    <div style={{ ...FRAME, background: "var(--spl-azul-medio)", color: "var(--spl-branco)" }} data-screen-label="Atributos">
      <Boomerang direction="ida" size={520} color="rgba(255,255,255,.06)" style={{ position: "absolute", right: -80, bottom: -120 }} />
      <div style={{ position: "absolute", inset: 0, padding: PAD, display: "flex", flexDirection: "column" }}>
        <div className="spl-eyebrow" style={{ color: "var(--spl-azul-claro)" }}>Atributos da marca</div>
        <h2 style={{ marginTop: 18, fontSize: 60, fontWeight: 800, letterSpacing: "-.03em", maxWidth: "22ch" }}>Seriedade não tem nada a ver com <span style={{ color: "var(--spl-azul-claro)" }}>falta de sorriso.</span></h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 32, marginTop: "auto" }}>
          {items.map(([icon, t, s]) => (
            <div key={t} style={{ paddingTop: 24, borderTop: "2px solid var(--spl-azul-claro)" }}>
              <Icon name={icon} size={30} color="var(--spl-azul-claro)" />
              <div style={{ marginTop: 16, fontSize: 26, fontWeight: 700, letterSpacing: "-.02em" }}>{t}</div>
              <p style={{ marginTop: 8, fontSize: 17, fontWeight: 300, lineHeight: 1.5, color: "rgba(255,255,255,.75)" }}>{s}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Slide 7 — encerramento */
function ClosingSlide() {
  return (
    <div style={{ ...FRAME, background: "var(--spl-azul-escuro)", color: "var(--spl-branco)" }} data-screen-label="Encerramento">
      <Boomerang direction="volta" size={860} color="rgba(20,156,216,.10)" style={{ position: "absolute", left: -180, top: -160 }} />
      <div style={{ position: "absolute", inset: 0, padding: PAD, display: "flex", flexDirection: "column", alignItems: "flex-start", justifyContent: "center" }}>
        <Logo variant="white" width={240} assetBase={A} />
        <h2 style={{ marginTop: 48, fontSize: 88, fontWeight: 800, lineHeight: .96, letterSpacing: "-.03em", maxWidth: "18ch" }}>
          SPL Engenharia.<br /><span style={{ color: "var(--spl-azul-claro)" }}>Respeito pela sua história.</span>
        </h2>
        <div style={{ display: "flex", gap: 40, marginTop: 56, fontSize: 18, color: "rgba(255,255,255,.72)" }}>
          <span>spl.com.br</span><span>(19) 3874-0000</span><span>Paulínia · SP</span>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { TitleSlide, SectionSlide, ManifestoSlide, StatsSlide, ProductSlide, AttributesSlide, ClosingSlide });