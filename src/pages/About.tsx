import {Reveal,Pending,Button} from '../components/UI';
import {asset} from '../utils/asset';

function TeamHero(){
  return <section className="team-hero" aria-labelledby="team-hero-title">
    <img className="team-hero-image" src={asset('/images/team/ums-team.png')} alt="Integrantes de UMS reunidos en UNICTEC 2026"/>
    <div className="team-hero-shade" aria-hidden="true"/>
    <div className="team-hero-speedlines" aria-hidden="true"/>
    <div className="container">
      <p className="eyebrow">UMS / UNI MOTORSPORT</p>
      <h1 id="team-hero-title">EL EQUIPO</h1>
      <p className="team-hero-description">Somos estudiantes de distintas disciplinas de la Universidad Nacional de Ingeniería, unidos para diseñar, fabricar y competir con nuestro propio monoplaza. Llevamos lo aprendido en el aula a un desafío real de ingeniería y trabajo en equipo.</p>
    </div>
  </section>;
}

export default function About(){return <><TeamHero/><section className="section"><div className="container split"><Reveal><p className="eyebrow">UNIVERSIDAD NACIONAL DE INGENIERÍA</p><h2>DE LIMA.<br/>HACIA LA PISTA.</h2><p>El proyecto UMS · UNI Motorsport se plantea como un espacio para conectar conocimientos de ingeniería con un reto de diseño y construcción.</p><Pending>Texto editorial propuesto. Historia, fecha de fundación, vinculación institucional y trayectoria pendientes de confirmación.</Pending></Reveal><div className="manifesto"><h3>El conocimiento se comparte.<br/>Las ideas se prueban.<br/>El progreso se construye juntos.</h3></div></div></section><section className="section muted"><div className="container"><p className="eyebrow">NUESTRO NORTE / PROPUESTA EDITORIAL</p><div className="three-grid">{[['Misión','Convertir el aprendizaje académico en experiencia práctica a través de un proyecto colaborativo de ingeniería.'],['Visión','Construir una plataforma de desarrollo estudiantil que pueda crecer, aprender y afrontar retos de competición.'],['Valores','Rigor técnico, colaboración, responsabilidad, curiosidad y mejora continua.']].map(([t,p])=><Reveal key={t} className="editorial-card"><h2>{t}</h2><p>{p}</p></Reveal>)}</div></div></section><section className="section"><div className="container split"><div><h2>UNA HISTORIA<br/>POR DOCUMENTAR.</h2><p>Los hitos merecen contarse con precisión.</p></div><div><h3>Trayectoria y logros</h3><p>Aquí incorporaremos la fundación del equipo, las temporadas, los prototipos y los resultados verificados. Todavía no se han proporcionado hitos oficiales.</p><div className="actions"><Button to="/equipo">Nuestro equipo</Button><Button to="/departamentos" outline>Departamentos</Button></div></div></div></section></>}
