import type { PageModule } from '../types';
import { SITE } from '../../config/site';

const page: PageModule = {
  en: {
    title: 'Mobile Drug Testing & Phlebotomy in Kilgore, TX | L&T Solutions',
    description: '24/7 mobile drug testing, DOT fleet compliance, legal DNA paternity, and home blood draws in Kilgore, TX (Gregg/Rusk County).',
    schemaType: 'CollectionPage',
    service: {
      name: 'Mobile Drug Testing, DNA & Phlebotomy in Kilgore, TX',
      serviceType: 'Mobile Specimen Collection & Phlebotomy',
      description: '24/7 mobile drug testing, DOT fleet compliance, AABB legal DNA paternity, and in-home blood draws in Kilgore, TX (Gregg and Rusk counties).',
      areaServed: 'Kilgore, TX, Gregg County and Rusk County',
    },
    blocks: [
      {
        type: 'hero',
        eyebrow: 'Kilgore & Gregg/Rusk Hub',
        title: 'Mobile Drug Testing, DNA & In-Home Blood Draws in Kilgore, TX',
        subtitle: 'On-site mobile specimen collection for industrial fleets, energy services, and homebound patients throughout Kilgore, TX.',
        image: 'kiaArrival',
        imageAlt: 'Silver Kia SUV mobile collection unit serving commercial fleets and residents in Kilgore, TX',
        primary: { label: 'Book Mobile Draw in Kilgore', href: 'contact' },
        secondary: { label: `Call 24/7 Dispatch: ${SITE.emergencyPhone.display}`, href: 'emergency' },
        badges: true,
      },
      {
        type: 'answer',
        bg: 'lavender',
        question: 'Does L&T Solutions offer mobile testing in Kilgore, TX?',
        answer: 'Yes. L&T Solutions dispatches mobile collection units directly to Kilgore, TX. We provide 5/10/12-panel drug screens, 90-day hair follicle testing, DOT physical coordination, AABB legal court DNA, and in-home blood draws for local residents.',
      },
      {
        type: 'cards',
        columns: 4,
        eyebrow: 'Kilgore Services',
        title: 'Testing & Collection Services in Kilgore, TX',
        intro: 'On-site collections for Gregg and Rusk County fleets, job sites, and homes.',
        cards: [
          { title: 'Workplace Drug Screens', text: '5, 10, and 12-panel urine, rapid oral fluid, and 90-day hair follicle testing.', href: 'drug', icon: 'flask' },
          { title: 'DOT Fleet & US-259 Dispatch', text: 'Random pool consortium, FMCSA Clearinghouse, and 24/7 post-accident testing.', href: 'dot', icon: 'truck' },
          { title: 'Legal Court DNA Paternity', text: 'AABB chain-of-custody DNA ($425 all-in) for Gregg and Rusk County courts.', href: 'dna', icon: 'scale' },
          { title: 'In-Home Blood Draws', text: 'Gentle mobile phlebotomy for seniors and homebound patients in Kilgore.', href: 'blood', icon: 'home' },
        ],
      },
      {
        type: 'tool',
        tool: 'mileage',
      },
      {
        type: 'split',
        bg: 'white',
        eyebrow: 'Fleet & Industrial Hub',
        title: 'Commercial Fleet & Terminal Drug Screening in Kilgore',
        text: 'From energy service contractors to trucking fleets operating along US-259 and I-20, our certified DOT collectors perform prompt on-site specimen collections.',
        items: [
          'Direct terminal and yard collections reducing employee downtime',
          'Full FMCSA Clearinghouse and random consortium compliance',
          'Certified split-specimen Chain of Custody (CCF) administration',
        ],
        image: 'dotDriver',
        imageAlt: 'DOT-certified medical collector reviewing chain of custody clipboard with commercial CDL driver in East Texas',
      },
      {
        type: 'split',
        reverse: true,
        bg: 'lavender',
        eyebrow: 'In-Home Care',
        title: 'Compassionate In-Home Blood Draws for Kilgore Patients',
        text: 'Save your family members a stressful trip to a clinical lab. Our certified phlebotomists bring sterile supplies and gentle technique directly to patient homes in Kilgore.',
        items: [
          'Gentle phlebotomy for homebound seniors and pediatric patients',
          'Routine doctor-ordered lab work delivered to Quest or Labcorp',
          'Transparent, upfront trip fees confirmed before dispatch',
        ],
        image: 'seniorBloodDraw',
        imageAlt: 'Certified Hispanic phlebotomist smiling and gently performing an in-home blood draw for an elderly lady in her armchair',
      },
      {
        type: 'faq',
        bg: 'white',
        title: 'Kilgore Mobile Testing FAQ',
        items: [
          {
            q: 'Do you test commercial fleets and energy crews on site in Kilgore?',
            a: 'Yes. Our mobile units dispatch to Kilgore yards and industrial parks along I-20 and US-259 for DOT, non-DOT, and post-accident drug and alcohol screening.',
          },
          {
            q: 'Can you collect legal DNA for Gregg or Rusk County family court?',
            a: 'Yes. Our AABB-trained collectors complete photo ID verification and witnessed cheek swabs in Kilgore, with court-admissible results in 2 to 3 business days.',
          },
          {
            q: 'How are in-home blood draws delivered from Kilgore?',
            a: 'Your specimens are kept in temperature-controlled medical coolers and delivered directly to Quest Diagnostics, Labcorp, or your ordering hospital lab.',
          },
        ],
      },
      {
        type: 'cta',
        title: 'Need On-Site Specimen Collection in Kilgore, TX?',
        text: `Call ${SITE.phone.display} to schedule your mobile phlebotomist or workplace collection in Kilgore today.`,
        primary: { label: 'Book Kilgore Visit', href: 'contact' },
        secondary: { label: `Call ${SITE.phone.display}`, href: 'tel' },
      },
    ],
  },
  es: {
    title: 'Pruebas Móviles de Drogas y Flebotomía en Kilgore, TX | L&T Solutions',
    description: 'Pruebas móviles de drogas 24/7, cumplimiento de flotas DOT, ADN legal y toma de sangre a domicilio en Kilgore, TX.',
    schemaType: 'CollectionPage',
    service: {
      name: 'Pruebas Móviles de Drogas, ADN y Flebotomía en Kilgore, TX',
      serviceType: 'Recolección Móvil de Muestras y Flebotomía',
      description: 'Pruebas móviles de drogas 24/7, cumplimiento DOT, ADN legal AABB y toma de sangre a domicilio en Kilgore, TX (condados de Gregg y Rusk).',
      areaServed: 'Kilgore, TX, Gregg County and Rusk County',
    },
    blocks: [
      {
        type: 'hero',
        eyebrow: 'Atención en Kilgore y Condado de Gregg/Rusk',
        title: 'Pruebas Móviles de Drogas, ADN y Toma de Sangre en Kilgore, TX',
        subtitle: 'Toma de muestras médica móvil para empresas industriales, sector energético y pacientes a domicilio en Kilgore, TX.',
        image: 'kiaArrival',
        imageAlt: 'Unidad médica móvil SUV Kia plateada atendiendo a flotas y residentes en Kilgore, TX',
        primary: { label: 'Agendar Servicio Móvil en Kilgore', href: 'contact' },
        secondary: { label: `Llamar 24/7: ${SITE.emergencyPhone.display}`, href: 'emergency' },
        badges: true,
      },
      {
        type: 'answer',
        bg: 'lavender',
        question: '¿Ofrecen pruebas móviles de drogas y toma de sangre en Kilgore, TX?',
        answer: 'Sí. L&T Solutions envía unidades móviles directamente a Kilgore, TX. Ofrecemos exámenes de drogas de 5, 10 y 12 paneles, folículo capilar de 90 días, ADN legal AABB y tomas de sangre a domicilio.',
      },
      {
        type: 'cards',
        columns: 4,
        eyebrow: 'Servicios en Kilgore',
        title: 'Servicios de Pruebas y Flebotomía en Kilgore, TX',
        intro: 'Atención en sitio para flotas, parques industriales y hogares en Gregg y Rusk.',
        cards: [
          { title: 'Pruebas de Drogas Laborales', text: 'Exámenes de 5, 10 y 12 paneles en orina, saliva y folículo capilar de 90 días.', href: 'drug', icon: 'flask' },
          { title: 'Flotas DOT sobre I-20 y US-259', text: 'Consorcio aleatorio, FMCSA Clearinghouse y respuesta post-accidente 24/7.', href: 'dot', icon: 'truck' },
          { title: 'ADN Legal para Corte', text: 'Pruebas AABB ($425 todo incluido) válidas en cortes de Gregg y Rusk.', href: 'dna', icon: 'scale' },
          { title: 'Toma de Sangre a Domicilio', text: 'Flebotomía suave en casa para adultos mayores y pacientes en Kilgore.', href: 'blood', icon: 'home' },
        ],
      },
      {
        type: 'tool',
        tool: 'mileage',
      },
      {
        type: 'split',
        bg: 'white',
        eyebrow: 'Transporte e Industria',
        title: 'Pruebas para Flotas Comerciales y Patios en Kilgore',
        text: 'Para empresas de servicios energéticos y flotillas de transporte sobre la US-259 y la I-20, nuestros recolectores certificados acuden a su patio para realizar exámenes en sitio.',
        items: [
          'Tomas en patio que evitan pérdidas de tiempo y desvíos de choferes',
          'Cumplimiento de Clearinghouse y consorcio aleatorio FMCSA',
          'Cadena de custodia oficial y muestra dividida para auditorías',
        ],
        image: 'dotDriver',
        imageAlt: 'Recolectora certificada DOT revisando formulario de custodia con chofer de camión comercial',
      },
      {
        type: 'split',
        reverse: true,
        bg: 'lavender',
        eyebrow: 'Atención en el Hogar',
        title: 'Tomas de Sangre Amables a Domicilio para Familias en Kilgore',
        text: 'Ahorre a sus seres queridos el viaje a una clínica lejana. Nuestras flebotomistas certificadas llevan material estéril y atención humana hasta su hogar.',
        items: [
          'Flebotomía delicada para adultos mayores y personas convalecientes',
          'Análisis clínicos entregados con refrigeración médica a Quest o Labcorp',
          'Tarifas de traslado claras y acordadas con anticipación',
        ],
        image: 'seniorBloodDraw',
        imageAlt: 'Flebotomista hispana certificada realizando con amabilidad una extracción de sangre a domicilio a una señora mayor en su sillón',
      },
      {
        type: 'faq',
        bg: 'white',
        title: 'Preguntas Frecuentes en Kilgore, TX',
        items: [
          {
            q: '¿Acuden a patios de camiones y empresas industriales en Kilgore?',
            a: 'Sí. Nuestras unidades móviles cubren la I-20 y la US-259 en Kilgore para pruebas DOT, no DOT y emergencias post-accidente las 24 horas.',
          },
          {
            q: '¿Pueden tomar pruebas de ADN legal para las cortes de Gregg o Rusk?',
            a: 'Sí. Realizamos verificación de identidad y toma presencial bajo protocolo AABB en Kilgore con resultados en 2 a 3 días hábiles.',
          },
          {
            q: '¿Cómo entregan las muestras de sangre tomadas a domicilio en Kilgore?',
            a: 'Las muestras viajan en hieleras médicas con control de temperatura directamente a Quest Diagnostics, Labcorp o su laboratorio hospitalario.',
          },
        ],
      },
      {
        type: 'cta',
        title: '¿Necesita Toma de Muestras en Kilgore, TX?',
        text: `Llame al ${SITE.phone.display} para agendar su flebotomista móvil o servicio de flotas en Kilgore.`,
        primary: { label: 'Agendar Visita en Kilgore', href: 'contact' },
        secondary: { label: `Llamar al ${SITE.phone.display}`, href: 'tel' },
      },
    ],
  },
};

export default page;
