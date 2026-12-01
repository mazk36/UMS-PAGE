import {asset} from '../utils/asset';
import {brand} from './brand';
export const site = {name:brand.name,university:'Universidad Nacional de Ingeniería',location:'Lima, Perú',tagline:brand.motto,email:null as string|null,instagram:null as string|null,linkedin:null as string|null,hero:asset('/images/cars/concept.svg'),notice:'Identidad UMS integrada · Contenido del equipo en preparación'};
export const navigation = [{label:'Inicio',path:'/'},{label:'Nosotros',path:'/nosotros'},{label:'Noticias',path:'/noticias'},{label:'Patrocinadores',path:'/patrocinadores'},{label:'Contacto',path:'/contacto'}];
export const departments = [
 ['Aerodinámica','El aire también forma parte del diseño.','Estudio del flujo, simulación CFD y desarrollo de superficies aerodinámicas.'],
 ['Chasis','La estructura de cada decisión.','Diseño estructural, seguridad e integración de los sistemas del monoplaza.'],
 ['Suspensión y dinámica vehicular','Precisión en cada curva.','Geometría de suspensión, comportamiento dinámico y contacto con la pista.'],
 ['Tren motriz','Transformar energía en movimiento.','Arquitectura de propulsión, transmisión y gestión de la energía.'],
 ['Electrónica','Conectar cada sistema.','Arquitectura eléctrica, sensores, adquisición de datos y sistemas de control.'],
 ['Software y telemetría','Los datos marcan el camino.','Herramientas de análisis, visualización y comunicación de datos del vehículo.'],
 ['Manufactura','Del modelo a la realidad.','Planificación de procesos, fabricación, ensamblaje y control de calidad.'],
 ['Gestión y logística','Hacer posible el proyecto.','Planificación, recursos, documentación y coordinación de actividades.'],
 ['Marketing y patrocinio','Construir conexiones.','Comunicación del proyecto y desarrollo de relaciones con colaboradores.']
].map(([name,tagline,description],i)=>({id:i,name,tagline,description}));
export const process = [{name:'Diseñar',text:'Una idea se convierte en ingeniería. Modelado, simulación y decisiones fundamentadas.'},{name:'Fabricar',text:'Del CAD al taller. Materiales, procesos y precisión para dar forma al proyecto.'},{name:'Validar',text:'Medir, analizar y mejorar. Cada prueba contrasta el diseño con la realidad.'},{name:'Competir',text:'Poner a prueba el trabajo en equipo en un entorno internacional de ingeniería.'}];
export type Member={name:string;role:string;department:string;specialty:string;photo:string};
export const members:Member[]=[];
export type Sponsor={name:string;category:string;logo:string;url:string};
export const sponsors:Sponsor[]=[];
export const news=[{slug:'ingenieria-en-equipo',title:'El comienzo de una historia de ingeniería.',category:'Equipo',date:null,image:site.hero,excerpt:'Así se verá una publicación del equipo. Este artículo es una muestra de diseño.',body:'Este es un artículo de demostración, pendiente de sustituir por una noticia oficial. Aquí podremos contar la historia del equipo, documentar un hito del proyecto y compartir las voces de sus integrantes.'},{slug:'del-diseno-a-la-pista',title:'Del primer trazo a la pista.',category:'Ingeniería',date:null,image:site.hero,excerpt:'Un espacio para compartir el proceso de diseño y desarrollo del monoplaza.',body:'Contenido de ejemplo. Esta sección está preparada para documentar diseño, simulación, fabricación y pruebas con fotografías y datos reales cuando estén disponibles.'},{slug:'construyamos-el-futuro',title:'Construyamos el siguiente capítulo.',category:'Comunidad',date:null,image:site.hero,excerpt:'Aquí compartiremos las novedades de nuestra comunidad y colaboradores.',body:'Contenido de ejemplo. Las futuras publicaciones sobre colaboraciones se incorporarán únicamente cuando los datos y acuerdos hayan sido confirmados.'}];
export const research=[['Simulación computacional','Explorar el diseño antes de fabricar. Análisis estructural, CFD y dinámica vehicular.'],['Software y datos','Convertir mediciones en decisiones con herramientas de análisis y visualización.'],['Telemetría','Observar el comportamiento del vehículo y establecer un proceso de validación.'],['Inteligencia artificial','Línea de interés por definir. No se afirma que exista un proyecto activo de IA o conducción autónoma.']];
