import {asset} from '../utils/asset';
export const homeContent={
 heroVideo:asset('/videos/layla-hero.mp4'),
 heroPoster:asset('/images/hero/layla-video-poster.jpg'),
 missionVideo:null as string|null,
 ticker:['Rumbo a Formula SAE Brazil 2027','UNI Motorsport','UM27','Lima Perú'],
 mission:'Llevar al Perú a la victoria',
 competition:'Formula Student es un desafío internacional que impulsa la excelencia en ingeniería y permite a los estudiantes convertir lo aprendido en soluciones reales. El diseño, la fabricación y el trabajo en equipo se ponen a prueba en un entorno competitivo. Las evaluaciones estáticas valoran los conocimientos y las decisiones técnicas; las pruebas dinámicas demuestran el rendimiento y la velocidad del monoplaza en pista.',
 teamPhoto:asset('/images/team/ums-team.png'),
};

export const constructionStages=[
 {image:asset('/images/process/definir-el-rumbo-team.png'),date:'ENE – FEB 2026',title:'Definir el rumbo',text:'Analizamos el reglamento de Formula SAE y planificamos el proyecto completo.'},
 {image:asset('/images/process/diseno-planos.jpg'),date:'ABR – OCT 2026',title:'Diseñar el auto',text:'Diseñamos el auto completo, pieza por pieza.'},
 {current:true,wideImage:true,image:asset('/images/process/um27-simulation.png'),date:'NOV – DIC 2026',title:'Comprobar y mejorar',text:'Probamos las piezas en computadora, corregimos errores y mejoramos el diseño.'},
 {image:asset('/images/process/construir-y-ensamblar.jpg'),date:'ENE – MAR 2027',title:'Construir y ensamblar',text:'Fabricamos las piezas, armamos el auto y ponemos en marcha el motor.'},
 {wideImage:true,image:asset('/images/process/completar-ensamblaje-um27.png'),date:'ABR – MAY 2027',title:'Completar el ensamblaje',text:'Instalamos el motor y terminamos de ensamblar el auto completo.'},
 {wideImage:true,image:asset('/images/process/presentar-nuestro-auto-um27.png'),date:'1 JUN 2027',title:'Presentar nuestro auto',text:'Terminamos el auto y lo exhibimos al público.'},
 {image:asset('/images/process/rumbo-a-brasil.jpg'),date:'28 JUN 2027',title:'Rumbo a Brasil',text:'Enviamos el auto a Brasil para la competencia.'},
 {image:asset('/images/process/competir-en-brasil-um27.png'),date:'28 JUL – 1 AGO 2027',title:'Competir en Brasil',text:'Llevamos el trabajo del equipo a la pista en Formula SAE Brazil.'},
];

export const competitionSections=[
 {title:'El mundo como pista',text:'Formula SAE reúne a universidades de todo el mundo con un gran reto: diseñar, financiar y construir un auto de fórmula para competir en pruebas y carreras.'},
 {title:'Una idea, muchos aliados',text:'Todo empieza con el diseño del auto y la búsqueda de patrocinadores que aporten piezas o dinero para hacerlo realidad.'},
 {title:'Del taller al asfalto',text:'Fabricamos y ensamblamos el auto. Después lo probamos en distintos circuitos para ajustar cada detalle y prepararlo para competir.'},
 {title:'Brasil, la gran prueba',text:'El auto viaja a Brasil para afrontar cinco pruebas en pista. El cierre es una carrera de resistencia en la que medimos nuestro trabajo frente a otros equipos universitarios.'},
];
