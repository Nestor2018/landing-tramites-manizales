import { BUSINESS_CONFIG, buildWhatsAppUrl } from '../config/business';
import { trackNavigationClick, trackWhatsAppClick } from '../utils/tracking';
import styles from './Footer.module.scss';
import {
  BrandCarIcon,
  ClockIcon,
  InfoIcon,
  MapPinIcon,
  ShieldCheckIcon,
  WhatsAppIcon,
} from './Icons';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(BUSINESS_CONFIG.defaultWhatsAppMessage);

  return (
    <footer className={styles.footer} data-track-section="footer">
      <div className="container">
        <div className={styles.topGrid}>
          <div className={styles.brandColumn}>
            <div className={styles.brandRow}>
              <span className={styles.logoMark}>
                <BrandCarIcon size={20} />
              </span>
              <span className={styles.brandName}>{BUSINESS_CONFIG.businessName}</span>
            </div>
            <p className={styles.brandSummary}>
              Gestoría privada especializada en traspasos de carros y motos, levantamiento de prenda
              y acompañamiento documental vehicular en toda Colombia.
            </p>
          </div>

          <div className={styles.detailsColumn}>
            <h2 className={styles.columnTitle}>Contacto y horarios</h2>
            <ul className={styles.detailsList}>
              <li className={styles.detailItem}>
                <MapPinIcon size={18} className={styles.detailIcon} />
                <span>{BUSINESS_CONFIG.cityBase}</span>
              </li>
              <li className={styles.detailItem}>
                <ClockIcon size={18} className={styles.detailIcon} />
                <span>{BUSINESS_CONFIG.businessHours}</span>
              </li>
              <li className={styles.detailItem}>
                <ShieldCheckIcon size={18} className={styles.detailIcon} />
                <span>Atención directa: {BUSINESS_CONFIG.agentName}</span>
              </li>
              <li className={styles.detailItem}>
                <WhatsAppIcon size={18} className={styles.whatsappIcon} />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactLink}
                  onClick={() => trackWhatsAppClick('footer_whatsapp_link', 'footer')}
                >
                  WhatsApp: {BUSINESS_CONFIG.displayPhone}
                </a>
              </li>
            </ul>
          </div>

          <div className={styles.linksColumn}>
            <h2 className={styles.columnTitle}>Accesos rápidos</h2>
            <ul className={styles.navList}>
              <li>
                <a
                  href="#servicios"
                  className={styles.footerLink}
                  onClick={() => trackNavigationClick('servicios', 'footer')}
                >
                  Servicios vehiculares
                </a>
              </li>
              <li>
                <a
                  href="#cobertura"
                  className={styles.footerLink}
                  onClick={() => trackNavigationClick('cobertura', 'footer')}
                >
                  Trámites en otras ciudades
                </a>
              </li>
              <li>
                <a
                  href="#como-funciona"
                  className={styles.footerLink}
                  onClick={() => trackNavigationClick('como-funciona', 'footer')}
                >
                  Cómo funciona
                </a>
              </li>
              <li>
                <a
                  href="#preguntas"
                  className={styles.footerLink}
                  onClick={() => trackNavigationClick('preguntas', 'footer')}
                >
                  Preguntas frecuentes
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.disclaimerBox} role="note" aria-label="Aviso legal">
          <InfoIcon size={18} className={styles.disclaimerIcon} />
          <p>{BUSINESS_CONFIG.legalDisclaimer}</p>
        </div>

        <div className={styles.bottomBar}>
          <p>
            © {currentYear} {BUSINESS_CONFIG.businessName}. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
