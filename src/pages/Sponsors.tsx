import type {CSSProperties} from 'react';
import {Cog, Flag, GraduationCap, Handshake} from 'lucide-react';
import {asset} from '../utils/asset';
import {Pending,Button} from '../components/UI';
import {sponsors} from '../data/site';

const partnerBenefits=[
  {icon:Flag,title:'TU MARCA EN MOVIMIENTO',text:'Explora espacios de visibilidad en el monoplaza, la indumentaria y los canales del equipo, según el acuerdo.'},
  {icon:GraduationCap,title:'TALENTO EN ACCIÓN',text:'Acércate a estudiantes que aplican sus conocimientos, toman decisiones y trabajan como un equipo multidisciplinario.'},
  {icon:Cog,title:'INGENIERÍA PUESTA A PRUEBA',text:'Conecta tus materiales, herramientas o tecnología con un proyecto universitario de diseño y fabricación.'},
  {icon:Handshake,title:'UNA META COMPARTIDA',text:'Ayúdanos a abrir camino para que más ingeniería peruana llegue a la competencia internacional.'},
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

export default function Sponsors(){
  const partnerImageStyle={'--partners-image':`url("${asset('/images/partners/uni-campus.png')}")`} as CSSProperties;

  return <>
    <section className="partners-hero" style={partnerImageStyle}>
      <div className="container">
        <p className="eyebrow">UNI MOTORSPORT / PATROCINADORES</p>
        <h1>CON LA AYUDA DE NUESTROS <span>PARTNERS</span></h1>
        <p className="lead">Nada de esto sería posible sin ustedes.</p>
      </div>
    </section>
    <WhyPartner/>
    <section className="section">
      <div className="container">
        {sponsors.length?sponsors.map(s=><a href={s.url} key={s.name} target="_blank" rel="noreferrer"><img src={s.logo} alt={s.name}/></a>):<>
          <div className="sponsor-slots tall">{['Principal','Tecnológico','Colaborador'].map(t=><div key={t}><span>{t}</span><p>Tu marca, aquí.</p></div>)}</div>
          <Pending>Espacios reservados. No representan patrocinadores ni acuerdos existentes.</Pending>
        </>}
        <div className="split section-end">
          <div><p className="eyebrow">UNA COLABORACIÓN CON PROPÓSITO</p><h2>SUMA TU EXPERIENCIA.</h2></div>
          <div><p>Podemos explorar colaboraciones en materiales, manufactura, herramientas, formación o apoyo al proyecto.</p><p>La visibilidad de marca, las actividades conjuntas y cualquier contraprestación se definirán en un acuerdo específico.</p><Button to="/contacto?interes=empresa">Hablemos de colaboración</Button></div>
        </div>
        <div className="download-panel"><h3>Dossier de colaboración</h3><p>Descarga una guía provisional con los apartados que completaremos junto al equipo. El dossier comercial oficial está pendiente.</p><a className="button" href={asset('/documents/guia-colaboracion.txt')} download>Descargar guía provisional</a></div>
      </div>
    </section>
  </>;
}
