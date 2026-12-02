import {useEffect,useRef} from 'react';
import {useReducedMotion} from 'motion/react';
import {homeContent} from '../data/home';
export default function HeroBackground(){
 const video=useRef<HTMLVideoElement>(null);
 const reduced=useReducedMotion();
 useEffect(()=>{if(reduced)video.current?.pause();else video.current?.play().catch(()=>{});},[reduced]);
 return <video ref={video} className="hero-video" src={homeContent.heroVideo} poster={homeContent.heroPoster} muted loop playsInline preload="metadata" autoPlay={!reduced} aria-label="Video de presentación de Layla V-1"/>;
}
