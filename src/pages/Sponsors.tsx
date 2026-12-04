import type {CSSProperties} from 'react';
import {Cog, Euro, Flag, GraduationCap, Handshake, Package, Wrench} from 'lucide-react';
import {asset} from '../utils/asset';
import {Button} from '../components/UI';
import {bronzePartners} from '../data/partners';

const partnerBenefits=[
  {icon:Flag,title:'TU MARCA EN MOVIMIENTO',text:'Explora espacios de visibilidad en el monoplaza, la indumentaria y los canales del equipo, según el acuerdo.'},
  {icon:GraduationCap,title:'TALENTO EN ACCIÓN',text:'Acércate a estudiantes que aplican sus conocimientos, toman decisiones y trabajan como un equipo multidisciplinario.'},
  {icon:Cog,title:'INGENIERÍA PUESTA A PRUEBA',text:'Conecta tus materiales, herramientas o tecnología con un proyecto universitario de diseño y fabricación.'},
  {icon:Handshake,title:'UNA META COMPARTIDA',text:'Ayúdanos a abrir camino para que más ingeniería peruana llegue a la competencia internacional.'},
];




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
  return <>
    <section className="partner-editorial" aria-label="Conoce a nuestros partners">
      <div className="partner-editorial-inner">
        {bronzePartners.map((partner,index)=><article className={`partner-feature${index%2?' is-reversed':''}`} key={partner.name}>
          <a className="partner-brand-panel" style={{'--partner-background':partner.background} as CSSProperties} href={partner.url} target="_blank" rel="noopener noreferrer" aria-label={`Visitar ${partner.name}`}>
            <img src={asset(partner.logo)} alt={`Logotipo de ${partner.name}`} loading="lazy"/>
          </a>
          <div className="partner-feature-copy">
            <p className="partner-feature-tier">Partner bronce</p>
            <h2>{partner.name}</h2>
            <p>{partner.description}</p>
            <a className="partner-discover" href={partner.url} target="_blank" rel="noopener noreferrer">Conoce más <span aria-hidden="true">→</span></a>
          </div>
        </article>)}
      </div>
    </section>
    <section className="partner-directory" aria-labelledby="partner-directory-title">
      <div className="partner-editorial-inner">
        <h2 id="partner-directory-title">Nuestros partners</h2>
        <div className="partner-directory-grid">
          {bronzePartners.map(partner=><a className="partner-directory-card" key={partner.name} href={partner.url} target="_blank" rel="noopener noreferrer">
            <div className="partner-brand-panel" style={{'--partner-background':partner.background} as CSSProperties}><img src={asset(partner.logo)} alt="" loading="lazy"/></div>
            <h3>{partner.name}<span aria-hidden="true">→</span></h3>
          </a>)}
        </div>
      </div>
    </section>
  </>;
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
  const partnerImageStyle={'--partners-image':`url("${asset('/images/partners/partners-hero-bahrain.jpg')}")`} as CSSProperties;

  return <>
    <section className="partners-hero partners-hero-premium" style={partnerImageStyle} aria-labelledby="partners-hero-title">
      <div className="container">
        <p className="eyebrow">UNI MOTORSPORT / PARTNERS</p>
        <h1 id="partners-hero-title">EL IMPULSO DETRÁS<br/>DE NUESTRO EQUIPO.</h1>
      </div>
    </section>
    <SponsorsShowcase/>
    <WhyPartner/>
    <SignaturesCampaign/>
    <PartnerInvitation/>
    <GeneralDonations/>
  </>;
}
