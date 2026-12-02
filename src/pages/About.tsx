import {asset} from '../utils/asset';

export default function About(){
  return <section className="team-hero" aria-labelledby="team-hero-title">
    <img className="team-hero-image" src={asset('/images/team/ums-team.png')} alt="Integrantes de UMS reunidos en UNICTEC 2026"/>
    <div className="team-hero-shade" aria-hidden="true"/>
    <div className="container">
      <p className="eyebrow">UMS / UNI MOTORSPORT</p>
      <h1 id="team-hero-title">EL EQUIPO</h1>
      <p className="team-hero-description">Somos estudiantes de distintas disciplinas de la Universidad Nacional de Ingeniería, unidos para diseñar, fabricar y competir con nuestro propio monoplaza. Llevamos lo aprendido en el aula a un desafío real de ingeniería y trabajo en equipo.</p>
    </div>
  </section>;
}
