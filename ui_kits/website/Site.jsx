const { NavBar, Footer } = window.SPLEngenhariaDesignSystem_c3487c;

function Site() {
  const [screen, setScreen] = React.useState("Home");
  const [property, setProperty] = React.useState(null);
  const go = (s, p) => { if (p) setProperty(p); setScreen(s); window.scrollTo(0, 0); };
  const overHero = screen === "Home" || screen === "Institucional";
  return (
    <div>
      <div style={overHero ? { position: "absolute", top: 0, left: 0, right: 0, zIndex: 10 } : null}>
        <NavBar items={NAV} active={screen === "detail" ? "Nossos imóveis" : screen} tone={overHero ? "inverse" : "light"} assetBase={ASSETS} onNavigate={go} cta="Portal do cliente" />
      </div>
      <div>
        {screen === "Home" ? <HomeScreen go={go} /> : null}
        {screen === "Nossos imóveis" ? <ListingScreen go={go} /> : null}
        {screen === "detail" ? <DetailScreen property={property} go={go} /> : null}
        {screen === "Institucional" || screen === "Faça parte" ? <InstitucionalScreen /> : null}
        {screen === "Contato" ? <InstitucionalScreen /> : null}
      </div>
      <Footer columns={FOOTER_COLUMNS} assetBase={ASSETS} />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(<Site />);