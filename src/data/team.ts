// Retratos y estados actuales de los tres pilotos.
export const aboutDrivers=[
  {id:1,name:'Marcelo Jauregui',photo:'/images/drivers/marcelo-jauregui-portrait-hq.png',photoAlt:'Retrato de Marcelo Jauregui'},
  {id:2,name:'Próximamente',photo:'/images/drivers/piloto-2-cutout.png',photoAlt:'Silueta del segundo piloto por anunciar',locked:true},
  {id:3,name:'Próximamente',photo:'/images/drivers/piloto-3-cutout.png',photoAlt:'Silueta del tercer piloto por anunciar',locked:true},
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
