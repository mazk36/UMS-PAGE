import {PageHero,Reveal,Pending} from '../components/UI';
import {research} from '../data/site';
import {Cpu,Activity,Box,Code2} from 'lucide-react';
export default function Research(){const icons=[Box,Code2,Activity,Cpu];return <><PageHero eyebrow="Investigación" title="PREGUNTAR. PROBAR. EVOLUCIONAR." text="El monoplaza como plataforma para explorar nuevas soluciones y aprender con evidencia."/><section className="section"><div className="container"><Pending>Líneas de trabajo propuestas. No representan capacidades o proyectos activos confirmados.</Pending><div className="two-grid">{research.map(([t,p],i)=>{const Icon=icons[i];return <Reveal className="research-card" key={t}><Icon size={40} strokeWidth={1}/><h2>{t}</h2><p>{p}</p></Reveal>})}</div></div></section></>}
