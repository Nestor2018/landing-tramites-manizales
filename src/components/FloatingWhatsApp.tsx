import { BUSINESS_CONFIG, buildWhatsAppUrl } from '../config/business';
import { trackWhatsAppClick } from '../utils/tracking';
import styles from './FloatingWhatsApp.module.scss';
import { WhatsAppIcon } from './Icons';

export function FloatingWhatsApp() {
  const whatsappUrl = buildWhatsAppUrl(BUSINESS_CONFIG.defaultWhatsAppMessage);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.floatingButton}
      aria-label="Cotizar traspaso o gestión vehicular por WhatsApp"
      onClick={() => trackWhatsAppClick('floating_whatsapp_cta', 'floating_button')}
    >
      <WhatsAppIcon size={24} />
      <span className={styles.label}>Cotizar por WhatsApp</span>
    </a>
  );
}
