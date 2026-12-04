import {useState} from 'react';
import {Link,NavLink,Outlet,useLocation} from 'react-router-dom';
import {Menu,X} from 'lucide-react';
import {site,navigation} from '../data/site';
import {brand} from '../data/brand';
import {bronzePartners} from '../data/partners';
import {asset} from '../utils/asset';
import {usePage} from '../hooks/usePage';

export function Logo({light=false}:{light?:boolean}){
 return <span className="logo"><img src={light?brand.logos.blackOnLight:brand.logos.primary} width="704" height="273" alt="UMS · UNI Motorsport"/></span>;
}

function FooterVideoPlaceholder(){
 return <div className="footer-video-placeholder" aria-label="Video de UNI Motorsport">
  <svg className="footer-video-ring" viewBox="0 0 160 160" aria-hidden="true">
   <defs><path id="footer-video-circle" d="M 80,80 m -62,0 a 62,62 0 1,1 124,0 a 62,62 0 1,1 -124,0"/></defs>
   <text><textPath href="#footer-video-circle">UNI MOTORSPORT · LAYLA V-1 · UNI MOTORSPORT · LAYLA V-1 ·</textPath></text>
  </svg>
  <span className="footer-video-center"><video src={asset('/videos/ums-footer-spaced.mp4')} autoPlay muted loop playsInline onLoadedMetadata={event=>{event.currentTarget.playbackRate=0.75;}} preload="metadata" aria-label="UNI Motorsport"/></span>
 </div>;
}

export default function Layout(){
 usePage();
 const [open,setOpen]=useState(false);
 const location=useLocation();
 const currentPath=location.pathname.replace(/\/+$/,'')||'/';
 const showCollaborate=currentPath!=='/'&&currentPath!=='/patrocinadores'&&currentPath!=='/nosotros'&&currentPath!=='/contacto';
 const whatsappNumber=site.whatsapp.replace(/\D/g,'');

 return <>
  <a className="skip" href="#main">Saltar al contenido</a>
  <header>
   <div className="nav-wrap">
    <Link to="/" aria-label="UMS · UNI Motorsport, inicio" onClick={()=>setOpen(false)}><Logo light/></Link>
    <button className="menu-toggle" aria-label={open?'Cerrar menú':'Abrir menú'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    <nav aria-label="Principal" className={open?'is-open':''}>
     {navigation.map(n=><NavLink key={n.path} to={n.path} onClick={()=>setOpen(false)}>{n.label}</NavLink>)}
     <Link className="nav-join" to="/contacto?interes=integrante" onClick={()=>setOpen(false)}>Únete al equipo</Link>
    </nav>
   </div>
  </header>
  <main id="main" key={location.pathname+location.search}><Outlet/></main>
  {showCollaborate&&<section className="collaborate"><div className="container collaboration-grid"><div><p className="eyebrow">EL SIGUIENTE CAPÍTULO SE CONSTRUYE JUNTOS</p><h2>Tu talento.<br/>Nuestro impulso.</h2></div><div><p>Desde el aula hasta la pista. Hay un lugar para quienes quieren aprender, crear y llevar la ingeniería más lejos.</p><div className="actions"><Link className="button light" to="/contacto?interes=integrante">Quiero formar parte</Link><Link className="button outline" to="/patrocinadores">Quiero colaborar</Link></div></div></div></section>}
  <footer>
   <div className="container">
    <section className="footer-partners" aria-labelledby="footer-partners-title">
     <h2 id="footer-partners-title">UNI MOTORSPORT <span>PARTNERS</span></h2>
     <div className="footer-partners-logos">
      {bronzePartners.map(partner=><a key={partner.name} href={partner.url} target="_blank" rel="noopener noreferrer" aria-label={`Visitar ${partner.name} (se abre en otra pestaña)`}><img src={asset(partner.logo)} alt={partner.name} loading="lazy"/><span>{partner.name}</span></a>)}
     </div>
    </section>
    <div className="footer-grid">
     <div className="footer-brand">
      <Link to="/" aria-label="UMS · UNI Motorsport, inicio"><Logo light/></Link>
      <FooterVideoPlaceholder/>
     </div>
     <div className="footer-primary-links" role="navigation" aria-label="Secciones principales">
      <Link to="/">Inicio</Link>
      <Link to="/nosotros">Nosotros</Link>
      <Link to="/equipo">Equipo</Link>
      <Link to="/patrocinadores">Patrocinadores</Link>
      <Link to="/contacto">Contacto</Link>
     </div>
     <div className="footer-secondary-links" role="navigation" aria-label="Más información">
      <Link to="/competicion">Formula SAE</Link>
      <Link to="/departamentos">Departamentos</Link>
      <Link to="/investigacion">Investigación</Link>
      <a href="https://www.uni.edu.pe/" target="_blank" rel="noreferrer">{site.university}</a>
      <a href={site.instagram} target="_blank" rel="noreferrer">Instagram</a>
      <a href={`https://wa.me/51${whatsappNumber}`} target="_blank" rel="noreferrer">WhatsApp</a>
      <a href={`mailto:${site.email}`}>{site.email}</a>
      <Link to="/informacion">Privacidad y estado del sitio</Link>
     </div>
    </div>
    <div className="footer-bottom">
     <span>© {new Date().getFullYear()} UMS · UNI Motorsport · {site.location}</span>
    </div>
   </div>
  </footer>
 </>;
}
