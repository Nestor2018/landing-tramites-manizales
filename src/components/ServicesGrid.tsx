import { SERVICES, buildWhatsAppUrl } from '../config/business';
import { trackWhatsAppClick } from '../utils/tracking';
import { CheckCircleIcon, ServiceIcon, WhatsAppIcon } from './Icons';
import styles from './ServicesGrid.module.scss';

export function ServicesGrid() {
  return (
    <section id="servicios" className={styles.section}>
      <div className="container">
        <header className={styles.sectionHeader}>
          <span className={styles.kicker}>Servicios de gestoría privada</span>
          <h2 className={styles.heading}>¿Qué gestión vehicular necesitas resolver hoy?</h2>
          <p className={styles.lead}>
            Selecciona el servicio y escríbenos por WhatsApp. Te calculamos el valor exacto según tu
            ciudad y vehículo, con requisitos claros y sin compromiso.
          </p>
        </header>

        <div className={styles.grid}>
          {SERVICES.map((service) => (
            <article key={service.id} className={styles.card}>
              <div className={styles.cardTop}>
                <span className={styles.iconBox}>
                  <ServiceIcon name={service.icon} size={22} />
                </span>
                <span className={styles.tag}>{service.tag}</span>
              </div>

              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDescription}>{service.description}</p>

              <ul className={styles.highlights}>
                {service.highlights.map((point) => (
                  <li key={point} className={styles.highlightItem}>
                    <CheckCircleIcon size={16} className={styles.checkIcon} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <a
                href={buildWhatsAppUrl(service.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.cardCta}
                onClick={() => trackWhatsAppClick(service.trackingLabel, 'services_grid')}
              >
                <WhatsAppIcon size={18} />
                <span>{service.ctaText}</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
