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
  /** Commercial brand name shown across header, hero, and footer */
  readonly businessName: string;
  /** Human broker name shown in trust signals (personal, direct attention) */
  readonly agentName: string;
  readonly tagline: string;
  /** 10-digit Colombian WhatsApp number prefixed by 57 */
  readonly whatsappPhone: string;
  /** Human-readable phone number displayed in the footer */
  readonly displayPhone: string;
  readonly cityBase: string;
  readonly businessHours: string;
  readonly defaultWhatsAppMessage: string;
  readonly nationalCoverageMessage: string;
  readonly dealershipMessage: string;
  readonly legalDisclaimer: string;
}

export const BUSINESS_CONFIG: BusinessConfig = {
  businessName: 'Traspasos y Gestoría Colombia',
  agentName: 'Juan Antonio Gómez',
  tagline: 'Asesoría y gestoría privada vehicular · Toda Colombia',
  whatsappPhone: '573103913345',
  displayPhone: '+57 310 391 3345',
  cityBase: 'Cobertura en toda Colombia · Sede base: Manizales, Caldas',
  businessHours: 'Lunes a Viernes 8:00 AM - 6:00 PM | Sábados 8:00 AM - 1:00 PM',
  defaultWhatsAppMessage:
    'Hola, necesito cotizar un traspaso o gestión vehicular. ¿Me pueden asesorar con requisitos y valor?',
  nationalCoverageMessage:
    'Hola, mi vehículo está matriculado en otra ciudad y necesito hacer un trámite sin viajar. ¿Cómo es el proceso y cuánto vale?',
  dealershipMessage:
    'Hola, trabajo con compraventa de vehículos y me interesa conocer tarifas por volumen para gestiones vehiculares.',
  legalDisclaimer:
    'Aviso legal: Somos un servicio privado e independiente de asesoría, coordinación y acompañamiento documental para propietarios y compradores de vehículos en Colombia. No somos una entidad pública ni gubernamental.',
};

export const TRUST_HIGHLIGHTS: readonly TrustHighlight[] = [
  {
    id: 'nationwide-network',
    title: 'Cobertura en toda Colombia',
    description:
      'Red de gestores aliados en Bogotá, Medellín, Cali, Eje Cafetero y principales ciudades para que no tengas que viajar.',
  },
  {
    id: 'transparent-pricing',
    title: 'Cotización clara en minutos',
    description:
      'Te calculamos el valor según tu ciudad y vehículo, separando costos del proceso y honorarios de asesoría.',
  },
  {
    id: 'local-presence',
    title: 'Atención directa y humana',
    description: `${BUSINESS_CONFIG.agentName} te atiende personalmente por WhatsApp, con trato directo y respaldo presencial en Manizales.`,
  },
  {
    id: 'whatsapp-updates',
    title: 'Seguimiento real paso a paso',
    description: 'Acompañamiento de principio a fin con reportes y soportes por WhatsApp, sin bots.',
  },
];

export const SERVICES: readonly ServiceItem[] = [
  {
    id: 'traspaso',
    icon: 'transfer',
    title: 'Traspaso de carro o moto',
    tag: 'Más solicitado',
    description:
      'Acompañamiento integral en el cambio de propietario para vehículos particulares, públicos o motocicletas en cualquier ciudad de Colombia.',
    highlights: [
      'Revisión previa de estado documental, impuestos y paz y salvo',
      'Asesoría en contrato de compraventa, mandato y firmas',
      'Coordinación completa sin filas ni viajes entre ciudades',
    ],
    ctaText: 'Cotizar valor del traspaso',
    whatsappMessage:
      'Hola, quiero cotizar un traspaso de vehículo. ¿Qué documentos y datos necesitan para revisar el valor?',
    trackingLabel: 'service_traspaso',
  },
  {
    id: 'levantamiento-prenda',
    icon: 'unlock',
    title: 'Levantamiento de prenda',
    tag: 'Créditos y financieras',
    description:
      'Asesoría y gestión privada para liberar tu carro o moto una vez terminaste de pagar el crédito con banco o entidad financiera.',
    highlights: [
      'Revisión de carta de paz y salvo de la financiera',
      'Coordinación documental sin perder tiempo en filas',
      'Posibilidad de combinarlo con traspaso en un solo proceso',
    ],
    ctaText: 'Cotizar levantamiento de prenda',
    whatsappMessage:
      'Hola, necesito hacer un levantamiento de prenda de mi vehículo. ¿Me indican costo y requisitos?',
    trackingLabel: 'service_levantamiento_prenda',
  },
  {
    id: 'traslado-cuenta',
    icon: 'relocation',
    title: 'Traslado entre ciudades',
    tag: 'Cobertura nacional',
    description:
      'Coordinamos el traslado de la carpeta de tu carro o moto desde otro municipio hacia la ciudad donde resides o vendes el vehículo.',
    highlights: [
      'Coordinación en la ciudad de origen sin que tengas que viajar',
      'Seguimiento al envío seguro y estado de la carpeta',
      'Orientación previa en costos e impuestos departamentales',
    ],
    ctaText: 'Cotizar traslado',
    whatsappMessage:
      'Hola, quiero cotizar un traslado de cuenta de un vehículo. ¿Qué ciudades manejan y cuánto tarda?',
    trackingLabel: 'service_traslado_cuenta',
  },
  {
    id: 'matricula',
    icon: 'registration',
    title: 'Acompañamiento vehículo nuevo',
    tag: 'Carros y motos nuevos',
    description:
      'Asesoría y coordinación documental para el registro inicial de carros y motos nuevos con entrega organizada y rápida.',
    highlights: [
      'Revisión previa de factura, manifiesto e improntas',
      'Orientación clara sobre costos e impuesto vehicular',
      'Acompañamiento completo hasta la entrega final',
    ],
    ctaText: 'Cotizar acompañamiento',
    whatsappMessage:
      'Hola, necesito cotizar el acompañamiento para registro de un vehículo nuevo. ¿Qué requisitos piden?',
    trackingLabel: 'service_matricula',
  },
  {
    id: 'improntas-duplicados',
    icon: 'fingerprint',
    title: 'Toma de improntas y soporte',
    tag: 'Soporte técnico',
    description:
      'Toma profesional y legible de improntas de motor y chasis, además de asesoría documental por pérdida o deterioro.',
    highlights: [
      'Improntas nítidas y bien tomadas para evitar devoluciones',
      'Asesoría para reposición documental en caso de pérdida',
      'Coordinación ágil y acompañamiento paso a paso',
    ],
    ctaText: 'Solicitar improntas / soporte',
    whatsappMessage:
      'Hola, necesito información sobre toma de improntas o soporte documental para mi vehículo.',
    trackingLabel: 'service_improntas_duplicados',
  },
  {
    id: 'otros-tramites',
    icon: 'clipboard',
    title: 'Compraventas y casos especiales',
    tag: 'Atención a medida',
    description:
      'Atención prioritaria y tarifas por volumen para compraventas, vendedores de usados y asesoría en casos documentales especiales.',
    highlights: [
      'Orientación para gestiones acumuladas o casos especiales',
      'Tarifas preferenciales para vendedores y concesionarios',
      'Red nacional de aliados para vehículos de otras ciudades',
    ],
    ctaText: 'Consultar mi caso',
    whatsappMessage:
      'Hola, necesito asesoría para una gestión vehicular especial. ¿Me pueden ayudar?',
    trackingLabel: 'service_otros_tramites',
  },
];

export const NATIONAL_CITIES: readonly string[] = [
  'Bogotá',
  'Medellín',
  'Cali',
  'Barranquilla',
  'Bucaramanga',
  'Cartagena',
  'Pereira',
  'Manizales',
  'Armenia',
  'Envigado',
  'Sabaneta',
  'Ibagué',
];

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    number: '01',
    title: 'Cotizas el valor exacto por WhatsApp',
    description:
      'Nos cuentas si es carro o moto, el servicio y la ciudad. Revisamos requisitos previos y te damos el valor total claro antes de empezar.',
  },
  {
    number: '02',
    title: 'Coordinamos documentos e improntas',
    description:
      'Te guiamos con firmas, contrato, mandato y toma de improntas con envío seguro entre ciudades si tu vehículo es foráneo.',
  },
  {
    number: '03',
    title: 'Gestionamos por ti y te entregamos listo',
    description:
      'Nuestro equipo y red de aliados en todo el país adelantan la gestión mientras recibes reportes de avance por WhatsApp hasta la entrega.',
  },
];

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'faq-price',
    question: '¿Cuánto vale el traspaso de un carro o una moto en Colombia?',
    answer:
      'El valor total depende del tipo de vehículo (carro o moto), la ciudad donde está registrado y el avalúo comercial (para retención en la fuente), más nuestros honorarios de gestión privada. Escríbenos por WhatsApp con el modelo y la ciudad y te damos el valor exacto en minutos sin compromiso.',
  },
  {
    id: 'faq-time',
    question: '¿Cuánto tiempo tarda un traspaso o un levantamiento de prenda?',
    answer:
      'Cuando la documentación, seguros, revisión vigente, impuestos y paz y salvo están al día, un traspaso local suele completarse en 1 a 3 días hábiles. Cuando se gestiona en otra ciudad del país puede tomar entre 3 y 6 días hábiles incluyendo la logística segura de documentos.',
  },
  {
    id: 'faq-other-cities',
    question:
      '¿Cómo funcionan las gestiones si mi vehículo está en Bogotá, Medellín, Cali u otra ciudad?',
    answer:
      'Contamos con una red verificada de gestores aliados en las principales ciudades de Colombia. Coordinamos contigo la revisión de documentos e improntas, adelantamos la gestión en la ciudad correspondiente y te enviamos la entrega final sin que tengas que viajar.',
  },
  {
    id: 'faq-security',
    question: '¿Cómo garantizan la seguridad de mis documentos y mi dinero?',
    answer:
      'Trabajamos con atención directa, personal y total transparencia desde el primer mensaje: te discriminamos exactamente cuánto corresponde a costos del proceso (con soportes) y cuánto a nuestros honorarios privados, además de enviarte reportes de avance por WhatsApp.',
  },
  {
    id: 'faq-fines',
    question: '¿Qué pasa si el vehículo o el propietario tiene impuestos o multas pendientes?',
    answer:
      'Antes de iniciar verificamos que comprador, vendedor y vehículo estén al día en impuestos y paz y salvo. Si existe algún valor pendiente, te orientamos claramente sobre qué debes poner al día para evitar devoluciones o retrasos.',
  },
  {
    id: 'faq-dealers',
    question: '¿Atienden compraventas, concesionarios o vendedores frecuentes de autos usados?',
    answer:
      'Sí. Ofrecemos atención prioritaria, seguimiento organizado y tarifas preferenciales por volumen para compraventas, asesores comerciales y vendedores independientes que necesitan resolver traspasos y levantamientos de prenda en toda Colombia con rapidez.',
  },
];

/**
 * Builds a properly encoded WhatsApp click-to-chat URL using the centralized business phone.
 */
export function buildWhatsAppUrl(message: string): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${BUSINESS_CONFIG.whatsappPhone}?text=${encodedMessage}`;
}
