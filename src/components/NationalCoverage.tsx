import { BUSINESS_CONFIG, NATIONAL_CITIES, buildWhatsAppUrl } from '../config/business';
import { trackWhatsAppClick } from '../utils/tracking';
import { CheckCircleIcon, GlobeIcon, WhatsAppIcon } from './Icons';
import styles from './NationalCoverage.module.scss';

const REMOTE_BENEFITS: readonly string[] = [
  'Sin tiquetes, peajes ni permisos en el trabajo para desplazarte a otra ciudad.',
  'Red de gestores aliados verificados en las principales ciudades de Colombia.',
  'Recibes soportes y actualizaciones constantes por WhatsApp en cada paso.',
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
              ¿Tu carro o moto está en Bogotá, Medellín, Cali, Barranquilla u otra ciudad?
            </h2>

            <p className={styles.description}>
              No necesitas viajar ni perder días completos en filas. Coordinamos contigo la
              documentación y adelantamos tu traspaso, levantamiento de prenda o traslado entre
              ciudades a través de nuestra red de gestores aliados en toda Colombia.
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
