import {aboutDrivers,teamPhotoSlots,teamApplicationUrl} from '../data/team';
import {asset} from '../utils/asset';
import {LockKeyhole} from 'lucide-react';

function TeamHero(){
  return <section className="team-hero" aria-labelledby="team-hero-title">
    <img className="team-hero-image" src={asset('/images/team/ums-team-hero.png')} alt="Integrantes de UNI Motorsport celebrando junto al piloto del equipo"/>
    <div className="team-hero-shade" aria-hidden="true"/>
    <div className="container">
      <p className="team-hero-category"><img src={asset('/logos/sae/sae-international.png')} alt="SAE International"/><span>FORMULA SAE</span></p>
      <h1 id="team-hero-title"><span>UNI MOTORSPORT</span><span className="team-hero-word">TEAM</span></h1>
    </div>
  </section>;
}

function TeamDrivers(){
  return <section className="about-roster-section" aria-labelledby="about-drivers-title">
    <h2 id="about-drivers-title">NUESTROS PILOTOS</h2>
    <div className="about-roster-grid">
      {aboutDrivers.map(driver=><article className="about-person-card" key={driver.id}>
        <div className={`about-driver-photo${driver.locked?' is-locked':' is-featured'}`}><img src={asset(driver.photo)} alt={driver.photoAlt} loading="lazy"/>{driver.locked&&<span className="about-driver-lock-icon" aria-hidden="true"><LockKeyhole size={28} strokeWidth={1.8}/></span>}</div>
        <h3>{driver.name}</h3>
      </article>)}
    </div>
  </section>;
}

function TeamGallery(){
  return <section className="about-roster-section about-team-gallery" aria-labelledby="about-team-title">
    <h2 id="about-team-title">NUESTRO EQUIPO</h2>
    <div className="about-roster-grid">
      {teamPhotoSlots.map(member=><article className="about-person-card" key={member.id}>
        <div className="about-member-photo">{member.photo?<img src={asset(member.photo)} alt={member.name} loading="lazy"/>:<span role="img" aria-label={`Espacio para la foto del integrante ${member.id}`}>{String(member.id).padStart(2,'0')}</span>}</div>
        <h3>{member.name}</h3>
        <p>{member.area}</p>
      </article>)}
    </div>
  </section>;
}

function JoinTeam(){
  return <section className="about-join-team" aria-labelledby="join-team-title">
    <img className="about-join-image" src={asset('/images/team/join-team-celebration.png')} alt="Celebración del equipo McLaren" loading="lazy"/>
    <div className="about-join-content">
      <h2 id="join-team-title">ÚNETE AL EQUIPO.</h2>
      {teamApplicationUrl?<a className="button" href={teamApplicationUrl} target="_blank" rel="noopener noreferrer">Quiero formar parte <span aria-hidden="true">↗</span></a>:<><button className="button" type="button" disabled aria-describedby="join-team-pending">Quiero formar parte <span aria-hidden="true">↗</span></button><p id="join-team-pending">Formulario próximamente.</p></>}
    </div>
  </section>;
}

export default function About(){return <><TeamHero/><div className="about-roster"><TeamDrivers/><TeamGallery/></div><JoinTeam/></>}
