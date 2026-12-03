import { BUSINESS_CONFIG, buildWhatsAppUrl } from '../config/business';
import { trackWhatsAppClick } from '../utils/tracking';
import styles from './Header.module.scss';
import { BrandCarIcon, WhatsAppIcon } from './Icons';

export function Header() {
  const whatsappUrl = buildWhatsAppUrl(BUSINESS_CONFIG.defaultWhatsAppMessage);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href="#inicio" className={styles.brand}>
          <span className={styles.logoMark}>
            <BrandCarIcon size={20} />
          </span>
          <span className={styles.brandText}>
            <span className={styles.brandName}>{BUSINESS_CONFIG.businessName}</span>
            <span className={styles.brandSub}>Manizales · Cobertura nacional</span>
          </span>
        </a>

        <nav className={styles.nav} aria-label="Navegación principal">
          <a href="#servicios" className={styles.navLink}>
            Servicios
          </a>
          <a href="#cobertura" className={styles.navLink}>
            Otras ciudades
          </a>
          <a href="#como-funciona" className={styles.navLink}>
            Cómo funciona
          </a>
          <a href="#preguntas" className={styles.navLink}>
            Preguntas
          </a>
        </nav>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.ctaButton}
          onClick={() => trackWhatsAppClick('header_cta', 'header')}
        >
          <WhatsAppIcon size={18} />
          <span>Cotizar</span>
        </a>
      </div>
    </header>
  );
}
