// Retratos provisionales. Sustituir por las fotografías del equipo UMS.
export const aboutDrivers=[
  {id:1,name:'Marcelo Jauregui',photo:'/images/drivers/reference-lando.webp',photoAlt:'Fotografía provisional de Lando Norris; pendiente de reemplazar por el piloto UMS'},
  {id:2,name:'Por confirmar',photo:'/images/drivers/reference-oscar.webp',photoAlt:'Fotografía provisional de Oscar Piastri; pendiente de reemplazar por el piloto UMS'},
  {id:3,name:'Por confirmar',photo:'/images/drivers/piloto-3-cutout.png',photoAlt:'Fotografía provisional para el tercer piloto UMS',cutout:true},
];

// 25 espacios editables para incorporar nombres, áreas y fotografías reales.
// Referencia de los retratos: https://www.mclaren.com/racing/formula-1/team/
type TeamPhotoSlot={id:number;name:string;area:string;photo:string|null};
export const teamPhotoSlots:TeamPhotoSlot[]=Array.from({length:25},(_,index)=>({
  id:index+1,
  name:`Integrante ${String(index+1).padStart(2,'0')}`,
  area:'Área por confirmar',
  photo:null,
}));

// Incorporar aquí el enlace al formulario de inscripción cuando esté disponible.
export const teamApplicationUrl:string|null=null;
