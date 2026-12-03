import type { PageModule } from '../types';
import { SITE } from '../../config/site';

const page: PageModule = {
  en: {
    title: 'Mobile Drug Testing & Phlebotomy in Hallsville, TX | L&T Solutions',
    description: 'Mobile drug testing, legal DNA paternity, notary public, and in-home blood draws for families and businesses in Hallsville, TX.',
    schemaType: 'CollectionPage',
    service: {
      name: 'Mobile Drug Testing, DNA & Phlebotomy in Hallsville, TX',
      serviceType: 'Mobile Specimen Collection & Phlebotomy',
      description: 'Mobile drug testing, AABB legal DNA paternity, notary public, and in-home blood draws in Hallsville, TX along the US-80 corridor.',
      areaServed: 'Hallsville, TX and Western Harrison County',
    },
    blocks: [
      {
        type: 'hero',
        eyebrow: 'Hallsville & East Harrison Hub',
        title: 'Mobile Drug Testing, DNA & In-Home Blood Draws in Hallsville, TX',
        subtitle: 'Fast, convenient mobile collection dispatches straight to your home, office, or job site in Hallsville, TX along US-80.',
        image: 'kiaArrival',
        imageAlt: 'Silver Kia SUV mobile collection unit serving families and businesses in Hallsville, TX',
        primary: { label: 'Book Mobile Draw in Hallsville', href: 'contact' },
        secondary: { label: `Call 24/7 Dispatch: ${SITE.emergencyPhone.display}`, href: 'emergency' },
        badges: true,
      },
      {
        type: 'answer',
        bg: 'lavender',
        question: 'Can I get a mobile blood draw or drug test in Hallsville, TX?',
        answer: 'Yes. Hallsville, TX is located directly in our core mobile service zone between Marshall and Longview. L&T Solutions dispatches certified phlebotomists and collectors to Hallsville homes and job sites for blood draws, drug screening, and legal DNA testing.',
      },
      {
        type: 'cards',
        columns: 4,
        eyebrow: 'Hallsville Services',
        title: 'Testing & Collection Services in Hallsville, TX',
        intro: 'Fast dispatch along US-80 or quick walk-in access at our Marshall clinic.',
        cards: [
          { title: 'In-Home Blood Draws', text: 'Gentle mobile phlebotomy for seniors, busy families, and homebound patients.', href: 'blood', icon: 'home' },
          { title: 'Legal & Private DNA', text: 'AABB court-admissible paternity ($425 all-in) and private DNA testing.', href: 'dna', icon: 'scale' },
          { title: 'Employer & DOT Screening', text: '5, 10, and 12-panel workplace drug screens and random DOT compliance.', href: 'drug', icon: 'flask' },
          { title: 'Mobile Notary Public', text: 'Document notarization, POAs, and affidavits dispatched to Hallsville homes.', href: 'notary', icon: 'clipboard' },
        ],
      },
      {
        type: 'tool',
        tool: 'mileage',
      },
      {
        type: 'split',
        bg: 'white',
        eyebrow: 'Family DNA Paternity',
        title: 'Court-Admissible & Private DNA Paternity in Hallsville',
        text: 'Need answers for Harrison County child support or private family clarity? Our certified DNA collectors travel to Hallsville to perform painless cheek swab collections under strict chain-of-custody protocols.',
        items: [
          'AABB-accredited partner laboratory results recognized by Texas family judges',
          'Gentle buccal cheek swabbing suitable for infants and adults',
          'Fast results in 2 to 3 business days via encrypted client portal',
        ],
        image: 'paternityConsult',
        imageAlt: 'African-American father and daughter in a compassionate private clinic consultation with a professional medical specialist',
      },
      {
        type: 'split',
        reverse: true,
        bg: 'lavender',
        eyebrow: 'US-80 Corridor Home Care',
        title: 'Convenient In-Home Blood Draws for Hallsville Residents',
        text: 'Skip the trip to Longview or Marshall for routine lab work. Our certified phlebotomists come directly to your residence in Hallsville to collect doctor-ordered specimens.',
        items: [
          'Gentle draws for seniors, busy parents, and mobility-impaired patients',
          'Specimens delivered under medical cold-chain to Quest, Labcorp, or local hospitals',
          'Flexible scheduling during morning fasting hours',
        ],
        image: 'seniorBloodDraw',
        imageAlt: 'Certified Hispanic phlebotomist smiling and gently performing an in-home blood draw for an elderly lady in her armchair',
      },
      {
        type: 'faq',
        bg: 'white',
        title: 'Hallsville Mobile Testing FAQ',
        items: [
          {
            q: 'How fast can a mobile phlebotomist reach Hallsville, TX?',
            a: 'Hallsville sits right along US-80 between our Marshall clinic and Longview. Most mobile appointments and urgent dispatches arrive within 30 to 60 minutes.',
          },
          {
            q: 'Are legal DNA tests collected in Hallsville valid in Harrison County courts?',
            a: 'Yes. Our AABB-accredited collections include photo ID verification and strict chain-of-custody accepted by Harrison County family courts.',
          },
          {
            q: 'Can I walk in instead of booking a mobile visit?',
            a: 'Yes. Our Marshall clinic at 203 A W. Pinecrest Dr. is a short drive east on US-80/I-20 and welcomes walk-ins Monday through Friday, 8:00 AM to 5:00 PM CT.',
          },
        ],
      },
      {
        type: 'cta',
        title: 'Need Mobile Testing in Hallsville, TX?',
        text: `Call ${SITE.phone.display} to schedule your mobile phlebotomist or employer screening in Hallsville today.`,
        primary: { label: 'Book Hallsville Visit', href: 'contact' },
        secondary: { label: `Call ${SITE.phone.display}`, href: 'tel' },
      },
    ],
  },
  es: {
    title: 'Pruebas Móviles de Drogas y Flebotomía en Hallsville, TX | L&T Solutions',
    description: 'Pruebas móviles de drogas, ADN legal de paternidad, notario público y toma de sangre a domicilio en Hallsville, TX.',
    schemaType: 'CollectionPage',
    service: {
      name: 'Pruebas Móviles de Drogas, ADN y Flebotomía en Hallsville, TX',
      serviceType: 'Recolección Móvil de Muestras y Flebotomía',
      description: 'Pruebas móviles de drogas, ADN legal AABB, notario público y toma de sangre a domicilio en Hallsville, TX sobre la US-80.',
      areaServed: 'Hallsville, TX and Western Harrison County',
    },
    blocks: [
      {
        type: 'hero',
        eyebrow: 'Atención en Hallsville y Este de Harrison',
        title: 'Pruebas Móviles de Drogas, ADN y Toma de Sangre en Hallsville, TX',
        subtitle: 'Servicio móvil rápido enviado directamente a su hogar, oficina o lugar de trabajo en Hallsville sobre la US-80.',
        image: 'kiaArrival',
        imageAlt: 'Unidad móvil SUV Kia gris plateada atendiendo a familias en Hallsville, TX',
        primary: { label: 'Agendar Servicio Móvil en Hallsville', href: 'contact' },
        secondary: { label: `Llamar 24/7: ${SITE.emergencyPhone.display}`, href: 'emergency' },
        badges: true,
      },
      {
        type: 'answer',
        bg: 'lavender',
        question: '¿Puedo solicitar toma de sangre a domicilio o prueba de drogas en Hallsville, TX?',
        answer: 'Sí. Hallsville se ubica directamente en nuestra zona principal de servicio entre Marshall y Longview. L&T Solutions envía flebotomistas certificadas a domicilios y empresas en Hallsville.',
      },
      {
        type: 'cards',
        columns: 4,
        eyebrow: 'Servicios en Hallsville',
        title: 'Servicios de Pruebas y Flebotomía en Hallsville, TX',
        intro: 'Despacho rápido por la US-80 o atención sin cita en nuestra clínica de Marshall.',
        cards: [
          { title: 'Toma de Sangre a Domicilio', text: 'Flebotomía suave para adultos mayores, familias y personas en casa.', href: 'blood', icon: 'home' },
          { title: 'ADN Legal y Privado', text: 'Paternidad legal AABB ($425 todo incluido) y pruebas confidenciales.', href: 'dna', icon: 'scale' },
          { title: 'Pruebas para Empleadores y DOT', text: 'Exámenes de 5, 10 y 12 paneles y cumplimiento DOT aleatorio.', href: 'drug', icon: 'flask' },
          { title: 'Notario Público Móvil', text: 'Certificación de documentos, poderes y declaraciones a domicilio.', href: 'notary', icon: 'clipboard' },
        ],
      },
      {
        type: 'tool',
        tool: 'mileage',
      },
      {
        type: 'split',
        bg: 'white',
        eyebrow: 'Pruebas de ADN Familiar',
        title: 'Pruebas de Paternidad Legales y Privadas en Hallsville',
        text: '¿Requiere respuestas para la corte de familia del condado de Harrison o tranquilidad personal? Nuestros recolectores certificados acuden a Hallsville para realizar hisopados bucales sin dolor bajo estricta cadena de custodia.',
        items: [
          'Resultados de laboratorios asociados AABB reconocidos por jueces de Texas',
          'Hisopado bucal suave adecuado para bebés, niños y adultos',
          'Resultados rápidos en 2 a 3 días hábiles en portal seguro',
        ],
        image: 'paternityConsult',
        imageAlt: 'Padre e hija en consulta médica familiar con especialista en clínica privada',
      },
      {
        type: 'split',
        reverse: true,
        bg: 'lavender',
        eyebrow: 'Atención en Casa en Hallsville',
        title: 'Extracciones de Sangre a Domicilio Cómodas y sin Estrés',
        text: 'Evite viajar a clínicas en Longview o Marshall. Nuestras flebotomistas van directamente a su casa en Hallsville para análisis clínicos ordenados por su doctor.',
        items: [
          'Atención paciente para personas mayores y personas convalecientes',
          'Muestras refrigeradas y entregadas a Quest, Labcorp o laboratorios de hospital',
          'Horarios matutinos disponibles para análisis en ayuno',
        ],
        image: 'seniorBloodDraw',
        imageAlt: 'Flebotomista hispana certificada realizando con amabilidad una extracción de sangre a domicilio a una señora mayor en su sillón',
      },
      {
        type: 'faq',
        bg: 'white',
        title: 'Preguntas Frecuentes en Hallsville, TX',
        items: [
          {
            q: '¿Qué tan rápido llega una unidad móvil a Hallsville, TX?',
            a: 'Hallsville está sobre la US-80 entre nuestra clínica en Marshall y Longview. La mayoría de las citas y despachos llegan en 30 a 60 minutos.',
          },
          {
            q: '¿Las pruebas de ADN legal tomadas en Hallsville son válidas en la corte de Harrison?',
            a: 'Sí. Nuestras recolecciones acreditadas por AABB incluyen verificación con identificación oficial y cadena de custodia aceptada por cortes familiares.',
          },
          {
            q: '¿Puedo acudir sin cita en lugar de pedir visita a domicilio?',
            a: 'Sí. Nuestra clínica en 203 A W. Pinecrest Dr., Marshall queda a pocos minutos al este y atiende sin cita de lunes a viernes, de 8:00 AM a 5:00 PM CT.',
          },
        ],
      },
      {
        type: 'cta',
        title: '¿Necesita Servicio Móvil en Hallsville, TX?',
        text: `Llame al ${SITE.phone.display} para agendar su flebotomista móvil en Hallsville.`,
        primary: { label: 'Agendar Visita en Hallsville', href: 'contact' },
        secondary: { label: `Llamar al ${SITE.phone.display}`, href: 'tel' },
      },
    ],
  },
};

export default page;
