import { ContactForm } from "@/features";
import styles from "./ContactsFormWrapper.module.scss";
import { useTranslations } from "next-intl";

interface ContactsFormWrapperProps {
  className?: string;
}

function ContactsFormWrapper({
  className = ''
}: ContactsFormWrapperProps) {

  const t = useTranslations('ContactsFormWrapper')

  const classes = [
    styles.contactsFormWrapper,
    className
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <section className={classes}>

      <div className={styles.contactsFormWrapper__header}>
        <h3 className={styles.contactsFormWrapper__title}>
          {t('title')}
        </h3>
        <p className={styles.contactsFormWrapper__description}>
          {t('description')}
        </p>
      </div>

      <ContactForm />

      <div className={styles.contactsFormWrapper__footer}>
        <p className={styles.contactsFormWrapper__text}>
          {t('footerText')}
        </p>
      </div>

    </section>
  );
}

export default ContactsFormWrapper;