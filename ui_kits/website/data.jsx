const NAV = ["Home","Nossos imóveis","Institucional","Faça parte","Contato"];
const ASSETS = "../../assets";
const PROPERTIES = [
  { name: "Botaniq", kind: "Home", city: "Paulínia", status: "Lançamento", attributes: [{icon:"bed-double",label:"2 Dorms."},{icon:"ruler",label:"58 m²"}] },
  { name: "Reserva SPL", kind: "Residencial", city: "Campinas", status: "Em obras", attributes: [{icon:"bed-double",label:"3 Dorms."},{icon:"ruler",label:"78 m²"}] },
  { name: "Vila Sereno", kind: "Home", city: "Sumaré", status: "Em obras", attributes: [{icon:"bed-double",label:"2 Dorms."},{icon:"car",label:"1 Vaga"}] },
  { name: "Alto da Mata", kind: "Residencial", city: "Paulínia", status: "Entregue", attributes: [{icon:"bed-double",label:"3 Dorms."},{icon:"ruler",label:"92 m²"}] },
  { name: "Praça Nova", kind: "Home", city: "Campinas", status: "Entregue", attributes: [{icon:"bed-double",label:"2 Dorms."},{icon:"ruler",label:"55 m²"}] },
  { name: "Jardim Aurora", kind: "Residencial", city: "Sumaré", status: "Lançamento", attributes: [{icon:"bed-double",label:"2 Dorms."},{icon:"ruler",label:"61 m²"}] },
];
const FOOTER_COLUMNS = [
  { title: "Imóveis", links: ["Lançamentos","Em obras","Entregues","Portal do cliente"] },
  { title: "Institucional", links: ["Nossa história","Manifesto","Faça parte","Investidor"] },
  { title: "Contato", links: ["Fale com um consultor","(19) 3874-0000","contato@spl.com.br","Paulínia · SP"] },
];
Object.assign(window, { NAV, ASSETS, PROPERTIES, FOOTER_COLUMNS });