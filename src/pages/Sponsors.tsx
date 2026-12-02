import type {CSSProperties} from 'react';
import {Cog, Euro, Flag, GraduationCap, Handshake, Package, Wrench} from 'lucide-react';
import {asset} from '../utils/asset';
import {Button} from '../components/UI';

const partnerBenefits=[
  {icon:Flag,title:'TU MARCA EN MOVIMIENTO',text:'Explora espacios de visibilidad en el monoplaza, la indumentaria y los canales del equipo, según el acuerdo.'},
  {icon:GraduationCap,title:'TALENTO EN ACCIÓN',text:'Acércate a estudiantes que aplican sus conocimientos, toman decisiones y trabajan como un equipo multidisciplinario.'},
  {icon:Cog,title:'INGENIERÍA PUESTA A PRUEBA',text:'Conecta tus materiales, herramientas o tecnología con un proyecto universitario de diseño y fabricación.'},
  {icon:Handshake,title:'UNA META COMPARTIDA',text:'Ayúdanos a abrir camino para que más ingeniería peruana llegue a la competencia internacional.'},
];

const bronzePartners=[
  {name:'Nexora Executive',logo:'/images/partners/sponsors/nexora-executive.png',url:'https://www.instagram.com/nexora_executive/'},
  {name:'Bravum Marketing',logo:'/images/partners/sponsors/bravum-marketing.png',url:'https://www.instagram.com/bravum_marketing/'},
  {name:'Innovaxiones',logo:'/images/partners/sponsors/innovaxiones.png',url:'https://www.innovaxiones.com/?utm_source=ig&utm_medium=social&utm_content=link_in_bio'},
];

const openPartnerLevels=['Platino','Oro','Plata'];

const partnerWays=[
  {icon:Euro,title:'APORTE ECONÓMICO',text:'Contribuye a cubrir materiales, fabricación, logística y la participación del equipo en competencia.'},
  {icon:Package,title:'MATERIALES Y COMPONENTES',text:'Aporta piezas, materias primas o herramientas para el diseño y la construcción de Layla V-1.'},
  {icon:Wrench,title:'SERVICIOS Y CONOCIMIENTO',text:'Comparte tecnología, software, ensayos o formación técnica con nuestros estudiantes.'},
];

function WhyPartner(){
  return <section className="why-partner" aria-labelledby="why-partner-title">
    <div className="container">
      <p className="eyebrow">01 / PARA EMPRESAS</p>
      <h2 id="why-partner-title">¿POR QUÉ COLABORAR?</h2>
      <div className="why-partner-grid">
        {partnerBenefits.map(({icon,title,text})=>{
          const Icon=icon;
          return <article key={title}>
            <div className="why-partner-icon"><Icon aria-hidden="true" size={23} strokeWidth={2.4}/></div>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>;
        })}
      </div>
      <Button to="/contacto?interes=empresa">Conversemos</Button>
    </div>
  </section>;
}

function SponsorsShowcase(){
  return <section className="sponsors-showcase" aria-labelledby="sponsors-showcase-title">
    <div className="container">
      <header className="sponsors-showcase-intro">
        <p className="eyebrow">EL APOYO QUE NOS IMPULSA</p>
        <h2 id="sponsors-showcase-title">NUESTROS PATROCINADORES</h2>
        <p>Gracias a quienes hacen posible nuestro proyecto.</p>
      </header>
      <div className="sponsor-levels">
        {openPartnerLevels.map(level=><section className="sponsor-level" key={level} aria-labelledby={`sponsor-level-${level.toLowerCase()}`}>
          <div className="sponsor-level-heading"><h3 id={`sponsor-level-${level.toLowerCase()}`}>{level}</h3></div>
          <p className="sponsor-level-empty">Sin patrocinadores por el momento.</p>
        </section>)}
        <section className="sponsor-level sponsor-level-bronze" aria-labelledby="sponsor-level-bronce">
          <div className="sponsor-level-heading"><h3 id="sponsor-level-bronce">Bronce</h3></div>
          <div className="sponsor-bronze-grid">
            {bronzePartners.map(partner=><a className="sponsor-logo-card" key={partner.name} href={partner.url} target="_blank" rel="noreferrer">
              <img src={asset(partner.logo)} alt={`Logotipo de ${partner.name}`}/>
              <span>{partner.name}</span>
            </a>)}
          </div>
        </section>
      </div>
    </div>
  </section>;
}

function SignaturesCampaign(){
  return <section className="signatures-campaign" aria-labelledby="signatures-campaign-title">
    <div className="container signatures-campaign-grid">
      <div className="signatures-campaign-copy">
        <p className="eyebrow">UNA CONTRIBUCIÓN QUE RUEDA CON NOSOTROS</p>
        <h2 id="signatures-campaign-title">200 FIRMAS</h2>
        <p className="signatures-campaign-lead">Por S/ 35, tu nombre puede ir en el auto.</p>
        <p>Queremos reunir 200 apoyos para impulsar Layla V-1. Iremos agregando aquí los nombres y firmas de quienes se sumen a esta iniciativa.</p>
        <a className="button signatures-campaign-cta" href="#donaciones">Aportar S/ 35</a>
      </div>
      <div className="signatures-board" aria-label="Espacio para los nombres y firmas de los colaboradores">
        <div className="signatures-board-head"><span>NOMBRE</span><span>FIRMA</span></div>
        <div className="signatures-board-empty">
          <p>Los nombres y firmas se incorporarán conforme confirmemos cada apoyo.</p>
        </div>
      </div>
    </div>
  </section>;
}

function PartnerInvitation(){
  return <section className="partner-invitation" id="colaborar" aria-labelledby="partner-invitation-title">
    <div className="container">
      <div className="partner-invitation-copy">
        <p className="eyebrow">CONSTRUYAMOS ESTE RETO JUNTOS</p>
        <h2 id="partner-invitation-title">¿QUIERES SER PARTNER?</h2>
        <p className="partner-invitation-description">Tu empresa puede impulsar el desarrollo de Layla V-1 y acompañar a UNI Motorsport en su camino hacia Formula SAE Brazil 2027.</p>
        <p className="partner-invitation-signature">También puedes aportar S/ 35 y llevar tu nombre en el auto.</p>
      </div>
      <div className="partner-invitation-grid">
        {partnerWays.map(({icon,title,text})=>{
          const Icon=icon;
          return <article key={title}>
            <div className="partner-invitation-icon"><Icon aria-hidden="true" size={22} strokeWidth={2.5}/></div>
            <div><h3>{title}</h3><p>{text}</p></div>
          </article>;
        })}
      </div>
      <Button to="/contacto?interes=empresa">Contacto para empresas</Button>
    </div>
  </section>;
}

function GeneralDonations(){
  return <section className="general-donations" id="donaciones" aria-labelledby="general-donations-title">
    <div className="container general-donations-grid">
      <div className="general-donations-copy">
        <p className="eyebrow">CADA APORTE SUMA</p>
        <h2 id="general-donations-title">DONACIONES</h2>
        <p>Usa el QR de Yape para aportar S/ 35 a la campaña de firmas o donar el monto que prefieras.</p>
        <p className="general-donations-thanks">Gracias a todas las personas que, aun sin poder aportar grandes sumas, nos dan su granito de arena para sacar este proyecto adelante. Cada apoyo cuenta y nos impulsa a seguir construyendo.</p>
      </div>
      <figure className="donation-qr-card">
        <div className="donation-qr-crop"><img src={asset('/images/donations/yape-qr-hq.png')} alt="Código QR de Yape para realizar donaciones a UNI Motorsport"/></div>
        <figcaption>Escanea el código con Yape</figcaption>
      </figure>
    </div>
  </section>;
}

export default function Sponsors(){
  const partnerImageStyle={'--partners-image':`url("${asset('/images/partners/uni-campus.png')}")`} as CSSProperties;

  return <>
    <section className="partners-hero" style={partnerImageStyle}>
      <div className="container">
        <p className="eyebrow">UNI MOTORSPORT / PATROCINADORES</p>
        <h1>CON LA AYUDA DE NUESTROS <span>PARTNERS</span></h1>
        <p className="lead">Nada de esto sería posible sin ustedes.</p>
        <a className="button partners-hero-cta" href="#colaborar">Quiero colaborar</a>
      </div>
    </section>
    <WhyPartner/>
    <SponsorsShowcase/>
    <SignaturesCampaign/>
    <PartnerInvitation/>
    <GeneralDonations/>
  </>;
}
