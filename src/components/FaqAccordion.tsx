import { useState } from 'react';
import { BUSINESS_CONFIG, FAQ_ITEMS, buildWhatsAppUrl } from '../config/business';
import { trackFaqOpen, trackWhatsAppClick } from '../utils/tracking';
import styles from './FaqAccordion.module.scss';
import { ChevronDownIcon, WhatsAppIcon } from './Icons';

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);
  const whatsappUrl = buildWhatsAppUrl(BUSINESS_CONFIG.defaultWhatsAppMessage);

  function handleToggle(itemId: string, question: string): void {
    const isOpening = openId !== itemId;
    if (isOpening) {
      trackFaqOpen(itemId, question);
    }
    setOpenId(isOpening ? itemId : null);
  }

  return (
    <section id="preguntas" className={styles.section}>
      <div className={`container ${styles.layout}`}>
        <header className={styles.header}>
          <span className={styles.kicker}>Preguntas frecuentes</span>
          <h2 className={styles.heading}>Resolvemos tus dudas antes de iniciar</h2>
          <p className={styles.lead}>
            Si tu caso tiene alguna particularidad (herencia, prenda antigua, multas pendientes o
            vehículo registrado en otra ciudad), consúltanos sin compromiso.
          </p>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.sideCta}
            onClick={() => trackWhatsAppClick('faq_question_cta', 'faq')}
          >
            <WhatsAppIcon size={18} />
            <span>Hacer una pregunta por WhatsApp</span>
          </a>
        </header>

        <div className={styles.list}>
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const buttonId = `${item.id}-button`;
            const panelId = `${item.id}-panel`;

            return (
              <div key={item.id} className={styles.item} data-open={isOpen}>
                <h3 className={styles.questionHeading}>
                  <button
                    id={buttonId}
                    type="button"
                    className={styles.trigger}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(item.id, item.question)}
                  >
                    <span>{item.question}</span>
                    <ChevronDownIcon
                      size={20}
                      className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`}
                    />
                  </button>
                </h3>

                <section
                  id={panelId}
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className={styles.panel}
                >
                  <p className={styles.answer}>{item.answer}</p>
                </section>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
