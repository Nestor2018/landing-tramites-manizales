export type ServiceIconName =
  | 'transfer'
  | 'registration'
  | 'unlock'
  | 'relocation'
  | 'fingerprint'
  | 'clipboard';

export interface ServiceItem {
  readonly id: string;
  readonly icon: ServiceIconName;
  readonly title: string;
  readonly tag: string;
  readonly description: string;
  readonly highlights: readonly string[];
  readonly ctaText: string;
  readonly whatsappMessage: string;
  readonly trackingLabel: string;
}

export interface TrustHighlight {
  readonly id: string;
  readonly title: string;
  readonly description: string;
}

export interface ProcessStep {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

export interface BusinessConfig {
  /** Replace with your commercial brand name or broker name before deploy */
  readonly businessName: string;
  /** Human broker name shown in trust signals (personal, direct attention) */
  readonly agentName: string;
  readonly tagline: string;
  /** Replace with the real 10-digit Colombian WhatsApp number prefixed by 57 */
  readonly whatsappPhone: string;
  /** Human-readable phone number displayed in the footer */
  readonly displayPhone: string;
  readonly cityBase: string;
  readonly businessHours: string;
  /** Replace with your production Google Tag Manager or Google Ads ID */
  readonly gtmId: string;
  readonly defaultWhatsAppMessage: string;
  readonly nationalCoverageMessage: string;
  readonly dealershipMessage: string;
  readonly legalDisclaimer: string;
}

export const BUSINESS_CONFIG: BusinessConfig = {
  businessName: 'Trámites de Tránsito Manizales',
  agentName: 'Juan Antonio Gómez',
  tagline: 'Gestoría privada de tránsito · Manizales y toda Colombia',
  whatsappPhone: '573103913345',
  displayPhone: '+57 310 391 3345',
  cityBase: 'Manizales, Caldas, Colombia',
  businessHours: 'Lunes a Viernes 8:00 AM - 6:00 PM | Sábados 8:00 AM - 1:00 PM',
  gtmId: 'GTM-XXXXXXX',
  defaultWhatsAppMessage:
    'Hola, necesito cotizar un trámite de tránsito. ¿Me pueden asesorar con requisitos y valor?',
  nationalCoverageMessage:
    'Hola, mi vehículo está matriculado en otra ciudad y necesito hacer un trámite sin viajar. ¿Cómo es el proceso?',
  dealershipMessage:
    'Hola, trabajo con compraventa de vehículos y me interesa conocer tarifas por volumen para trámites de tránsito.',
  legalDisclaimer:
    'Aviso legal: Somos un servicio privado e independiente de gestoría y asesoría en trámites de tránsito. No representamos ni pertenecemos a la Secretaría de Movilidad de Manizales, al RUNT ni a ninguna entidad gubernamental.',
};

export const TRUST_HIGHLIGHTS: readonly TrustHighlight[] = [
  {
    id: 'local-presence',
    title: 'Atención presencial en Manizales',
    description: `${BUSINESS_CONFIG.agentName} te atiende personalmente en Manizales y el Eje Cafetero, con trato directo y cercano.`,
  },
  {
    id: 'nationwide-network',
    title: 'Red de aliados a nivel nacional',
    description: 'Contactos confiables en organismos de tránsito de las principales ciudades.',
  },
  {
    id: 'transparent-pricing',
    title: 'Pago transparente y claro',
    description:
      'Te detallamos por separado los derechos oficiales de tránsito y nuestros honorarios.',
  },
  {
    id: 'whatsapp-updates',
    title: 'Seguimiento directo por WhatsApp',
    description: 'Acompañamiento real de principio a fin sin intermediarios ni bots.',
  },
];

export const SERVICES: readonly ServiceItem[] = [
  {
    id: 'traspaso',
    icon: 'transfer',
    title: 'Traspaso de vehículo',
    tag: 'Carros y motos',
    description:
      'Cambio de propietario seguro y ágil para vehículos particulares, públicos o motocicletas, tanto en Manizales como en otras ciudades.',
    highlights: [
      'Validación previa de RUNT, impuestos y comparendos',
      'Revisión de contrato de compraventa y formularios',
      'Gestión ante el organismo de tránsito sin filas',
    ],
    ctaText: 'Cotizar traspaso',
    whatsappMessage:
      'Hola, quiero cotizar un traspaso de vehículo. ¿Qué documentos y datos necesitan para revisar?',
    trackingLabel: 'service_traspaso',
  },
  {
    id: 'matricula',
    icon: 'registration',
    title: 'Matrícula inicial',
    tag: 'Vehículo nuevo',
    description:
      'Registro inicial de carros y motos nuevos ante el organismo de tránsito con entrega ágil de placas y licencia de tránsito.',
    highlights: [
      'Radicación de factura, manifiesto e improntas',
      'Liquidación de derechos e impuesto vehicular',
      'Entrega coordinada de tarjeta de propiedad y placas',
    ],
    ctaText: 'Cotizar matrícula',
    whatsappMessage:
      'Hola, necesito cotizar una matrícula inicial de vehículo. ¿Qué requisitos piden?',
    trackingLabel: 'service_matricula',
  },
  {
    id: 'levantamiento-prenda',
    icon: 'unlock',
    title: 'Levantamiento de prenda',
    tag: 'Financieras y bancos',
    description:
      'Libera tu vehículo después de terminar de pagar el crédito con banco o financiera para actualizar la licencia de tránsito.',
    highlights: [
      'Verificación de carta de levantamiento y RUNT',
      'Radicación sin perder tiempo en ventanillas',
      'Opción de combinar con traspaso en el mismo proceso',
    ],
    ctaText: 'Cotizar levantamiento',
    whatsappMessage:
      'Hola, necesito hacer un levantamiento de prenda de mi vehículo. ¿Me indican costo y requisitos?',
    trackingLabel: 'service_levantamiento_prenda',
  },
  {
    id: 'traslado-cuenta',
    icon: 'relocation',
    title: 'Traslado de cuenta',
    tag: 'Entre ciudades',
    description:
      'Trasladamos la carpeta de tu vehículo desde otro municipio hacia Manizales o hacia la ciudad donde lo necesites.',
    highlights: [
      'Gestión en el tránsito de origen sin que viajes',
      'Seguimiento al envío y radicación de la carpeta',
      'Asesoría en costos e impuestos departamentales',
    ],
    ctaText: 'Cotizar traslado',
    whatsappMessage:
      'Hola, quiero cotizar un traslado de cuenta de un vehículo. ¿Qué ciudades manejan y cuánto tarda?',
    trackingLabel: 'service_traslado_cuenta',
  },
  {
    id: 'improntas-duplicados',
    icon: 'fingerprint',
    title: 'Toma de improntas y duplicados',
    tag: 'Soporte técnico',
    description:
      'Toma profesional de improntas de motor y chasis, duplicado de licencia de tránsito y duplicado de placas por pérdida o deterioro.',
    highlights: [
      'Improntas legibles aceptadas en cualquier tránsito',
      'Duplicado de tarjeta de propiedad y placas',
      'Coordinación rápida en Manizales',
    ],
    ctaText: 'Solicitar improntas / duplicado',
    whatsappMessage:
      'Hola, necesito información sobre toma de improntas o duplicado de documentos/placas.',
    trackingLabel: 'service_improntas_duplicados',
  },
  {
    id: 'otros-tramites',
    icon: 'clipboard',
    title: 'Otros trámites y compraventas',
    tag: 'Atención a medida',
    description:
      'Cambio de color, cancelación de matrícula, inscripción de prenda y atención prioritaria con tarifa especial para compraventas de autos.',
    highlights: [
      'Asesoría para casos especiales o trámites acumulados',
      'Atención ágil para vendedores y concesionarios',
      'Red nacional para trámites de vehículos foráneos',
    ],
    ctaText: 'Consultar otro trámite',
    whatsappMessage:
      'Hola, necesito asesoría para un trámite de tránsito especial. ¿Me pueden ayudar?',
    trackingLabel: 'service_otros_tramites',
  },
];

export const NATIONAL_CITIES: readonly string[] = [
  'Bogotá',
  'Medellín',
  'Cali',
  'Pereira',
  'Armenia',
  'Envigado',
  'Sabaneta',
  'Ibagué',
  'Bucaramanga',
  'Barranquilla',
  'Cartagena',
  'Chinchiná y Caldas',
];

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    number: '01',
    title: 'Cotizas y validamos requisitos por WhatsApp',
    description:
      'Nos indicas el trámite y la ciudad de matrícula. Verificamos estado en RUNT, requisitos y te damos el valor total claro antes de empezar.',
  },
  {
    number: '02',
    title: 'Coordinamos documentos e improntas',
    description:
      'Recibimos o coordinamos la documentación, firmas y toma de improntas en Manizales, o te indicamos el envío seguro si estás en otra ciudad.',
  },
  {
    number: '03',
    title: 'Gestionamos en tránsito y te entregamos listo',
    description:
      'Radicamos ante el organismo de tránsito en Manizales o con nuestros gestores aliados en otras ciudades y te mantenemos informado hasta la entrega.',
  },
];

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'faq-time',
    question: '¿Cuánto tiempo tarda un traspaso o una matrícula?',
    answer:
      'En Manizales, cuando la documentación, SOAT, revisión técnico-mecánica, impuestos y paz y salvo de comparendos están al día, un traspaso suele completarse en 1 a 3 días hábiles según la carga del organismo de tránsito. En otras ciudades puede tomar entre 3 y 6 días hábiles incluyendo logística de documentos.',
  },
  {
    id: 'faq-fines',
    question: '¿Qué pasa si el vehículo o el propietario tiene comparendos o impuestos pendientes?',
    answer:
      'Antes de radicar cualquier trámite verificamos el estado en RUNT, SIMIT e impuestos departamentales. Para que el tránsito apruebe el trámite es obligatorio estar a paz y salvo; nosotros te orientamos sobre qué valores exactos debes cancelar para evitar devoluciones o retrasos.',
  },
  {
    id: 'faq-security',
    question: '¿Cómo garantizan la seguridad de mis documentos y mi dinero?',
    answer:
      'Trabajamos con atención directa en Manizales y total transparencia desde el inicio: te discriminamos exactamente cuánto corresponde a tasas oficiales de tránsito (con sus recibos) y cuánto a honorarios de gestión. Además te enviamos reportes de avance y comprobantes de radicación por WhatsApp.',
  },
  {
    id: 'faq-other-cities',
    question:
      '¿Cómo hacen trámites si mi vehículo está matriculado en Bogotá, Medellín, Cali u otra ciudad?',
    answer:
      'Contamos con una red de gestores de confianza en las principales secretarías de tránsito del país. Coordinamos contigo los documentos e improntas aquí en Manizales, los gestionamos directamente con nuestro aliado en la ciudad donde está matriculado el vehículo y te entregamos la tarjeta de propiedad sin que tengas que viajar.',
  },
  {
    id: 'faq-requirements',
    question: '¿Qué requisitos básicos necesito para un traspaso de carro o moto?',
    answer:
      'Por lo general se requiere que comprador y vendedor estén inscritos en el RUNT, SOAT y técnico-mecánica vigentes (si aplica por modelo), paz y salvo de comparendos e impuestos al día, contrato de compraventa, formulario FUN firmado, copia de cédulas e improntas del vehículo. Escríbenos por WhatsApp y te enviamos la lista exacta para tu caso.',
  },
  {
    id: 'faq-dealers',
    question: '¿Atienden compraventas, concesionarios o vendedores frecuentes de autos usados?',
    answer:
      'Sí. Ofrecemos atención prioritaria, seguimiento organizado y tarifas preferenciales por volumen para compraventas, asesores comerciales y vendedores independientes que necesitan resolver traspasos, prendas y trámites en otras ciudades con rapidez.',
  },
];

/**
 * Builds a properly encoded WhatsApp click-to-chat URL using the centralized business phone.
 */
export function buildWhatsAppUrl(message: string): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${BUSINESS_CONFIG.whatsappPhone}?text=${encodedMessage}`;
}
