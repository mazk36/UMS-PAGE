import {useEffect,useRef,useState} from 'react';
import {useReducedMotion} from 'motion/react';
import {Pause,Play} from 'lucide-react';
import {homeContent} from '../data/home';
export default function HeroBackground(){
 const video=useRef<HTMLVideoElement>(null);
 const reduced=useReducedMotion();
 const [playing,setPlaying]=useState(false);
 useEffect(()=>{if(reduced)video.current?.pause();else video.current?.play().catch(()=>{});},[reduced]);
 function toggle(){if(!video.current)return;if(video.current.paused)video.current.play().catch(()=>{});else video.current.pause();}
 return <><video ref={video} className="hero-video" src={homeContent.heroVideo} poster={homeContent.heroPoster} muted loop playsInline preload="metadata" autoPlay={!reduced} onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} aria-label="Video de presentación de Layla V-1"/><button className="hero-video-toggle" type="button" onClick={toggle} aria-label={playing?'Pausar video del hero':'Reproducir video del hero'}>{playing?<Pause size={16}/>:<Play size={16}/>}<span>{playing?'Pausar video':'Reproducir video'}</span></button></>;
}
