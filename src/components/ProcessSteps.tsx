import { BUSINESS_CONFIG, PROCESS_STEPS, buildWhatsAppUrl } from '../config/business';
import { trackWhatsAppClick } from '../utils/tracking';
import { WhatsAppIcon } from './Icons';
import styles from './ProcessSteps.module.scss';

export function ProcessSteps() {
  const whatsappUrl = buildWhatsAppUrl(BUSINESS_CONFIG.defaultWhatsAppMessage);

  return (
    <section id="como-funciona" className={styles.section}>
      <div className="container">
        <header className={styles.header}>
          <span className={styles.kicker}>Proceso simple y transparente</span>
          <h2 className={styles.heading}>Así de fácil resolvemos tu trámite en 3 pasos</h2>
          <p className={styles.lead}>
            Sin vueltas innecesarias ni costos sorpresa. Desde el primer mensaje sabes exactamente
            qué se requiere y cuánto cuesta.
          </p>
        </header>

        <ol className={styles.steps}>
          {PROCESS_STEPS.map((step) => (
            <li key={step.number} className={styles.stepCard}>
              <span className={styles.stepNumber} aria-hidden="true">
                {step.number}
              </span>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDescription}>{step.description}</p>
            </li>
          ))}
        </ol>

        <div className={styles.ctaBar}>
          <p className={styles.ctaText}>
            ¿Listo para empezar? Escríbenos ahora y revisamos tu caso en minutos.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ctaButton}
            onClick={() => trackWhatsAppClick('process_steps_cta', 'process_steps')}
          >
            <WhatsAppIcon size={19} />
            <span>Iniciar cotización por WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
