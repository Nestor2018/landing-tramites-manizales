import { BUSINESS_CONFIG, NATIONAL_CITIES, buildWhatsAppUrl } from '../config/business';
import { trackWhatsAppClick } from '../utils/tracking';
import { CheckCircleIcon, GlobeIcon, WhatsAppIcon } from './Icons';
import styles from './NationalCoverage.module.scss';

const REMOTE_BENEFITS: readonly string[] = [
  'Sin tiquetes, peajes ni permisos en el trabajo para desplazarte a otra ciudad.',
  'Red de gestores aliados verificados directamente en cada organismo de tránsito.',
  'Recibes fotos de radicación y actualizaciones constantes por WhatsApp.',
];

export function NationalCoverage() {
  const remoteCtaUrl = buildWhatsAppUrl(BUSINESS_CONFIG.nationalCoverageMessage);

  return (
    <section id="cobertura" className={styles.section}>
      <div className="container">
        <div className={styles.panel}>
          <div className={styles.info}>
            <span className={styles.badge}>
              <GlobeIcon size={16} />
              <span>Cobertura en toda Colombia</span>
            </span>

            <h2 className={styles.heading}>
              ¿Tu vehículo está matriculado en Bogotá, Medellín, Cali o Pereira?
            </h2>

            <p className={styles.description}>
              No necesitas viajar ni perder días completos en filas. Desde Manizales coordinamos la
              documentación y gestionamos tu traspaso, levantamiento de prenda o traslado de cuenta
              directamente a través de nuestros contactos en tránsito a nivel nacional.
            </p>

            <ul className={styles.benefits}>
              {REMOTE_BENEFITS.map((benefit) => (
                <li key={benefit} className={styles.benefitItem}>
                  <CheckCircleIcon size={18} className={styles.benefitIcon} />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <a
              href={remoteCtaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaButton}
              onClick={() => trackWhatsAppClick('national_coverage_cta', 'national_coverage')}
            >
              <WhatsAppIcon size={20} />
              <span>Cotizar trámite en otra ciudad</span>
            </a>
          </div>

          <div className={styles.citiesBox}>
            <h3 className={styles.citiesTitle}>Principales ciudades con gestión activa</h3>
            <p className={styles.citiesSubtitle}>
              Si tu placa pertenece a otro municipio de Colombia, escríbenos y confirmamos cobertura
              de inmediato.
            </p>

            <ul className={styles.cityList}>
              {NATIONAL_CITIES.map((city) => (
                <li key={city} className={styles.cityPill}>
                  {city}
                </li>
              ))}
            </ul>

            <div className={styles.dealerNote}>
              <strong>¿Tienes compraventa o vendes autos usados?</strong> Pregunta por nuestra
              atención prioritaria y tarifas por volumen para trámites locales y nacionales.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
