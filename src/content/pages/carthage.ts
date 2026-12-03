import type { PageModule } from '../types';
import { SITE } from '../../config/site';

const page: PageModule = {
  en: {
    title: 'Mobile Drug Testing & Phlebotomy in Carthage, TX | L&T Solutions',
    description: '24/7 mobile drug testing, oilfield workforce screening, legal DNA paternity, and in-home blood draws in Carthage, TX and Panola County.',
    schemaType: 'CollectionPage',
    service: {
      name: 'Mobile Drug Testing, DNA & Phlebotomy in Carthage, TX',
      serviceType: 'Mobile Specimen Collection & Phlebotomy',
      description: '24/7 mobile drug testing, oilfield workforce screening, AABB legal DNA paternity, and in-home blood draws in Carthage, TX and Panola County.',
      areaServed: 'Carthage, TX and Panola County',
    },
    blocks: [
      {
        type: 'hero',
        eyebrow: 'Carthage & Panola County Hub',
        title: '24/7 Mobile Drug Testing, DNA & Phlebotomy in Carthage, TX',
        subtitle: 'Dedicated mobile medical collection serving oilfield contractors, industrial fleets, and residential patients throughout Carthage and Panola County.',
        image: 'kiaArrival',
        imageAlt: 'Silver Kia SUV mobile collection unit serving energy contractors and residents in Carthage, TX',
        primary: { label: 'Request Dispatch in Carthage', href: 'contact' },
        secondary: { label: `Call 24/7 Dispatch: ${SITE.emergencyPhone.display}`, href: 'emergency' },
        badges: true,
      },
      {
        type: 'answer',
        bg: 'lavender',
        question: 'How do I schedule mobile drug testing or a home blood draw in Carthage, TX?',
        answer: 'L&T Solutions dispatches mobile collection units daily to Carthage, TX and Panola County. We provide 24/7 emergency post-accident drug screens for pipeline contractors, DOT fleet screening, AABB legal DNA paternity collections, and gentle home phlebotomy for seniors.',
      },
      {
        type: 'cards',
        columns: 4,
        eyebrow: 'Carthage Services',
        title: 'Testing & Collection Services in Carthage, TX',
        intro: 'Dispatched directly to your Panola County job site, office, or home.',
        cards: [
          { title: 'Oilfield & Workplace Drug Testing', text: 'Rapid 5, 10, and 12-panel urine, oral fluid, and 90-day hair follicle screens.', href: 'drug', icon: 'flask' },
          { title: 'DOT & Pipeline Compliance', text: '24/7 post-accident, random pool consortium, and breath alcohol testing.', href: 'dot', icon: 'truck' },
          { title: 'Legal Court DNA Paternity', text: 'AABB chain-of-custody DNA ($425 all-in) valid for Panola County family court.', href: 'dna', icon: 'scale' },
          { title: 'In-Home Blood Draws', text: 'Gentle mobile phlebotomy for seniors and homebound patients in Carthage.', href: 'blood', icon: 'home' },
        ],
      },
      {
        type: 'tool',
        tool: 'mileage',
      },
      {
        type: 'split',
        bg: 'white',
        eyebrow: 'Energy & Industrial Safety',
        title: 'On-Site Oilfield, Pipeline & Industrial Workforce Testing',
        text: 'Keep your Panola County operations running without sending crews off-site. Our mobile collectors arrive equipped with rapid drug screens, breathalyzers, and tamper-evident custody documentation.',
        items: [
          'Immediate post-accident emergency dispatch available 24/7/365',
          'Fast oral fluid and 5/10/12-panel urine screens on operating shifts',
          'Full OSHA and Texas Labor Code §411.091 regulatory compliance',
        ],
        image: 'corpDrugTest',
        imageAlt: 'Certified occupational health specialist administering rapid screening at an industrial worksite in East Texas',
      },
      {
        type: 'split',
        reverse: true,
        bg: 'lavender',
        eyebrow: 'Panola County Home Care',
        title: 'Gentle In-Home Phlebotomy for Carthage Seniors & Families',
        text: 'Avoid the highway drive to outpatient clinics. Our certified mobile phlebotomists come directly to your residence in Carthage and Panola County for doctor-ordered blood work.',
        items: [
          'Gentle technique and compassionate care for elderly and homebound patients',
          'Strict adherence to doctor-ordered requisition forms and fasting protocols',
          'Specimens delivered under medical refrigeration to your preferred lab',
        ],
        image: 'seniorBloodDraw',
        imageAlt: 'Certified Hispanic phlebotomist smiling and gently performing an in-home blood draw for an elderly lady in her armchair',
      },
      {
        type: 'faq',
        bg: 'white',
        title: 'Carthage & Panola County FAQ',
        items: [
          {
            q: 'Do you dispatch 24/7 for oilfield and pipeline post-accident testing in Carthage?',
            a: 'Yes. Our DOT-qualified collectors respond 24/7 along US-59, US-79, and surrounding Panola County lease roads with a target arrival within 1 to 2 hours.',
          },
          {
            q: 'Are your legal DNA paternity tests accepted in Panola County courts?',
            a: 'Yes. All legal DNA collections follow strict AABB chain-of-custody with government photo ID and witnessed cheek swabbing, accepted by Texas family courts.',
          },
          {
            q: 'Can Carthage seniors get routine doctor-ordered blood draws at home?',
            a: 'Yes. Our mobile phlebotomists draw blood at your home in Carthage and transport refrigerated specimens to Quest, Labcorp, or your physician’s preferred lab.',
          },
        ],
      },
      {
        type: 'cta',
        title: 'Need Mobile Testing in Carthage, TX?',
        text: `Call ${SITE.phone.display} for mobile phlebotomy or 24/7 fleet dispatch in Panola County.`,
        primary: { label: 'Book Carthage Visit', href: 'contact' },
        secondary: { label: `Call ${SITE.phone.display}`, href: 'tel' },
      },
    ],
  },
  es: {
    title: 'Pruebas Móviles de Drogas y Flebotomía en Carthage, TX | L&T Solutions',
    description: 'Pruebas móviles de drogas 24/7, exámenes petroleros, ADN legal y toma de sangre a domicilio en Carthage, TX y el condado de Panola.',
    schemaType: 'CollectionPage',
    service: {
      name: 'Pruebas Móviles de Drogas, ADN y Flebotomía en Carthage, TX',
      serviceType: 'Recolección Móvil de Muestras y Flebotomía',
      description: 'Pruebas móviles de drogas 24/7, exámenes para cuadrillas petroleras, ADN legal AABB y toma de sangre a domicilio en Carthage, TX y el condado de Panola.',
      areaServed: 'Carthage, TX and Panola County',
    },
    blocks: [
      {
        type: 'hero',
        eyebrow: 'Atención en Carthage y Condado de Panola',
        title: 'Pruebas Móviles de Drogas, ADN y Toma de Sangre en Carthage, TX',
        subtitle: 'Servicio móvil médico dedicado a empresas petroleras, contratistas y familias en Carthage y el condado de Panola.',
        image: 'kiaArrival',
        imageAlt: 'Unidad móvil SUV Kia gris plateada en sitio de trabajo en Carthage, TX',
        primary: { label: 'Solicitar Servicio en Carthage', href: 'contact' },
        secondary: { label: `Llamar 24/7: ${SITE.emergencyPhone.display}`, href: 'emergency' },
        badges: true,
      },
      {
        type: 'answer',
        bg: 'lavender',
        question: '¿Cómo solicito pruebas móviles de drogas o toma de sangre en Carthage, TX?',
        answer: 'L&T Solutions envía unidades móviles diariamente a Carthage, TX y el condado de Panola. Ofrecemos pruebas 24/7 por accidentes para contratistas, cumplimiento DOT, ADN legal AABB y flebotomía a domicilio.',
      },
      {
        type: 'cards',
        columns: 4,
        eyebrow: 'Servicios en Carthage',
        title: 'Servicios de Pruebas y Toma de Muestras en Carthage, TX',
        intro: 'Enviados directamente a su obra, empresa u hogar en el condado de Panola.',
        cards: [
          { title: 'Drogas para Industria y Petroleras', text: 'Exámenes de 5, 10 y 12 paneles en orina, saliva y folículo capilar de 90 días.', href: 'drug', icon: 'flask' },
          { title: 'Cumplimiento DOT y Oleoductos', text: 'Pruebas post-accidente 24/7, consorcio aleatorio y alcoholímetro.', href: 'dot', icon: 'truck' },
          { title: 'ADN Legal para Corte', text: 'ADN con cadena de custodia AABB ($425 todo incluido) válido en la corte de Panola.', href: 'dna', icon: 'scale' },
          { title: 'Toma de Sangre a Domicilio', text: 'Flebotomía móvil amable para adultos mayores y pacientes en casa en Carthage.', href: 'blood', icon: 'home' },
        ],
      },
      {
        type: 'tool',
        tool: 'mileage',
      },
      {
        type: 'split',
        bg: 'white',
        eyebrow: 'Seguridad en Oleoductos y Energía',
        title: 'Pruebas en el Sitio para Cuadrillas y Campos Petroleros',
        text: 'Mantenga sus operaciones en el condado de Panola sin trasladar cuadrillas. Nuestros recolectores móviles llegan equipados con pruebas rápidas de drogas, alcoholímetros y actas oficiales de custodia.',
        items: [
          'Despacho de emergencia post-accidente las 24 horas, los 365 días del año',
          'Pruebas rápidas de saliva y orina en turnos operativos',
          'Cumplimiento cabal con normas OSHA y el Código Laboral de Texas',
        ],
        image: 'corpDrugTest',
        imageAlt: 'Especialista de salud ocupacional certificada realizando prueba rápida en una planta industrial',
      },
      {
        type: 'split',
        reverse: true,
        bg: 'lavender',
        eyebrow: 'Atención en Casa en Panola',
        title: 'Toma de Sangre Amable a Domicilio para Adultos Mayores en Carthage',
        text: 'Evite traslados largos en carretera. Nuestras flebotomistas certificadas van directamente a su hogar en Carthage y el condado de Panola para análisis ordenados por su médico.',
        items: [
          'Trato comprensivo y respetuoso para adultos mayores y personas convalecientes',
          'Cumplimiento estricto de las órdenes médicas y tiempos de ayuno',
          'Muestras refrigeradas y entregadas oportunamente al laboratorio elegido',
        ],
        image: 'seniorBloodDraw',
        imageAlt: 'Flebotomista hispana certificada realizando con amabilidad una extracción de sangre a domicilio a una señora mayor en su sillón',
      },
      {
        type: 'faq',
        bg: 'white',
        title: 'Preguntas Frecuentes en Carthage y Condado de Panola',
        items: [
          {
            q: '¿Atienden emergencias 24/7 por accidentes en campos petroleros de Carthage?',
            a: 'Sí. Nuestros recolectores DOT acuden las 24 horas sobre la US-59, US-79 y caminos del condado de Panola con meta de llegada de 1 a 2 horas.',
          },
          {
            q: '¿Sus pruebas de ADN legal son válidas en la corte del condado de Panola?',
            a: 'Sí. Toda prueba legal sigue cadena de custodia AABB con identificación oficial y toma presencial, aceptada por jueces familiares en Texas.',
          },
          {
            q: '¿Pueden tomar muestras de sangre ordenadas por médico a domicilio en Carthage?',
            a: 'Sí. Nuestras flebotomistas acuden a su domicilio y entregan las muestras refrigeradas a Quest, Labcorp o al laboratorio indicado por su médico.',
          },
        ],
      },
      {
        type: 'cta',
        title: '¿Necesita Servicio Móvil en Carthage, TX?',
        text: `Llame al ${SITE.phone.display} para flebotomía a domicilio o servicio de flotas en Panola.`,
        primary: { label: 'Agendar Visita en Carthage', href: 'contact' },
        secondary: { label: `Llamar al ${SITE.phone.display}`, href: 'tel' },
      },
    ],
  },
};

export default page;
