import React,{Suspense,lazy} from 'react';
import ReactDOM from 'react-dom/client';
import {BrowserRouter,Routes,Route,Link} from 'react-router-dom';
import {MotionConfig} from 'motion/react';
import Layout from './layouts/Layout';
import Home from './pages/Home';
import './styles/theme.css';
const About=lazy(()=>import('./pages/About'));const Team=lazy(()=>import('./pages/Team'));const Departments=lazy(()=>import('./pages/Departments'));const Competition=lazy(()=>import('./pages/Competition'));const Research=lazy(()=>import('./pages/Research'));const Sponsors=lazy(()=>import('./pages/Sponsors'));const Contact=lazy(()=>import('./pages/Contact'));const Information=lazy(()=>import('./pages/Information'));
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><MotionConfig reducedMotion="user"><BrowserRouter basename={import.meta.env.BASE_URL}><Suspense fallback={<div className="loading" role="status">Preparando el proyecto…</div>}><Routes><Route element={<Layout/>}><Route index element={<Home/>}/><Route path="nosotros" element={<About/>}/><Route path="equipo" element={<Team/>}/><Route path="departamentos" element={<Departments/>}/><Route path="competicion" element={<Competition/>}/><Route path="investigacion" element={<Research/>}/><Route path="patrocinadores" element={<Sponsors/>}/><Route path="contacto" element={<Contact/>}/><Route path="informacion" element={<Information/>}/><Route path="*" element={<section className="section container"><h1>Esta página no está en la pista.</h1><Link className="button" to="/">Volver al inicio</Link></section>}/></Route></Routes></Suspense></BrowserRouter></MotionConfig></React.StrictMode>);
