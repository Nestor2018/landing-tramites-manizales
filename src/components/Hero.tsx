import { BUSINESS_CONFIG, TRUST_HIGHLIGHTS, buildWhatsAppUrl } from '../config/business';
import { trackNavigationClick, trackWhatsAppClick } from '../utils/tracking';
import styles from './Hero.module.scss';
import { ShieldCheckIcon, WhatsAppIcon } from './Icons';

export function Hero() {
  const whatsappUrl = buildWhatsAppUrl(BUSINESS_CONFIG.defaultWhatsAppMessage);

  return (
    <section id="inicio" className={styles.hero}>
      <div className={`container ${styles.container}`}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>
            <ShieldCheckIcon size={16} />
            <span>{BUSINESS_CONFIG.tagline}</span>
          </p>

          <h1 className={styles.title}>
            Traspasos y gestoría vehicular en toda Colombia,{' '}
            <span className={styles.highlight}>sin filas ni viajes</span>
          </h1>

          <p className={styles.subtitle}>
            ¿Compraste o vendiste carro o moto, o necesitas un levantamiento de prenda? Te cotizamos
            el valor exacto en minutos y coordinamos todo el proceso por ti con tarifas claras y
            seguimiento paso a paso por WhatsApp en cualquier ciudad del país.
          </p>

          <p className={styles.agentNote}>
            Te atiende directamente{' '}
            <strong className={styles.agentName}>{BUSINESS_CONFIG.agentName}</strong>
          </p>

          <div className={styles.actions}>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primaryCta}
              onClick={() => trackWhatsAppClick('hero_primary_cta', 'hero')}
            >
              <WhatsAppIcon size={22} />
              <span>Cotizar valor de mi traspaso por WhatsApp</span>
            </a>

            <a
              href="#servicios"
              className={styles.secondaryCta}
              onClick={() => trackNavigationClick('servicios', 'hero')}
            >
              Ver todos los servicios
            </a>
          </div>

          <p className={styles.responseNote}>
            Respuesta rápida en minutos · Cotización transparente sin compromiso
          </p>
        </div>

        <ul className={styles.trustGrid} aria-label="Garantías del servicio">
          {TRUST_HIGHLIGHTS.map((item) => (
            <li key={item.id} className={styles.trustCard}>
              <span className={styles.trustIcon}>
                <ShieldCheckIcon size={18} />
              </span>
              <div>
                <h2 className={styles.trustTitle}>{item.title}</h2>
                <p className={styles.trustDescription}>{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
