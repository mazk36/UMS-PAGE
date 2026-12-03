import {asset} from '../utils/asset';
export const homeContent={
 heroVideo:asset('/videos/layla-hero.mp4'),
 heroPoster:asset('/images/hero/layla-video-poster.jpg'),
 missionVideo:null as string|null,
 ticker:['Rumbo a Formula SAE Brazil 2027','UNI Motorsport','Layla V-1','Lima Perú'],
 mission:'Llevar al Perú a la victoria',
 competition:'Formula Student es un desafío internacional que impulsa la excelencia en ingeniería y permite a los estudiantes convertir lo aprendido en soluciones reales. El diseño, la fabricación y el trabajo en equipo se ponen a prueba en un entorno competitivo. Las evaluaciones estáticas valoran los conocimientos y las decisiones técnicas; las pruebas dinámicas demuestran el rendimiento y la velocidad del monoplaza en pista.',
 teamPhoto:asset('/images/team/ums-team.png'),
};

export const constructionStages=[
 {date:'DIC 2026',title:'Definir el rumbo',text:'Revisamos las reglas y decidimos cómo será nuestro auto.'},
 {date:'ENE 2027',title:'Dar forma al auto',text:'Mejoramos su estructura y elegimos los principales componentes.'},
 {date:'FEB 2027',title:'Preparar la construcción',text:'Comprobamos el diseño, preparamos los planos y conseguimos los materiales.'},
 {date:'MAR 2027',title:'Construir la estructura',text:'Armamos la base del auto y terminamos de diseñar sus sistemas.'},
 {date:'ABR 2027',title:'Fabricar las piezas',text:'Construimos los componentes y recibimos el motor y los neumáticos.'},
 {date:'MAY 2027',title:'Ensamblar el auto',text:'Unimos todas las piezas, conectamos los sistemas y encendemos el motor.'},
 {date:'JUN 2027',title:'Salir a pista',text:'Probamos el auto y ajustamos frenos, dirección y motor.'},
 {date:'JUL 2027',title:'Afinar cada detalle',text:'Volvemos a pista para mejorar el rendimiento y comprobar que todo funcione.'},
];
