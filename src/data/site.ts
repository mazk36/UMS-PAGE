import {asset} from '../utils/asset';
import {brand} from './brand';
export const site = {name:brand.name,university:'Universidad Nacional de Ingeniería',location:'Lima, Perú',tagline:brand.motto,email:'Uni.motor.sport@uni.edu.pe',instagram:'https://www.instagram.com/uni_motorsport/',linkedin:null as string|null,whatsapp:'923 848 305',hero:asset('/images/cars/concept.svg'),notice:'Identidad UMS integrada · Contenido del equipo en preparación'};
export const navigation = [{label:'Inicio',path:'/'},{label:'Nosotros',path:'/nosotros'},{label:'Patrocinadores',path:'/patrocinadores'},{label:'Contacto',path:'/contacto'}];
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
export const research=[['Simulación computacional','Explorar el diseño antes de fabricar. Análisis estructural, CFD y dinámica vehicular.'],['Software y datos','Convertir mediciones en decisiones con herramientas de análisis y visualización.'],['Telemetría','Observar el comportamiento del vehículo y establecer un proceso de validación.'],['Inteligencia artificial','Línea de interés por definir. No se afirma que exista un proyecto activo de IA o conducción autónoma.']];
