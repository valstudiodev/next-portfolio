import { useTranslations } from "next-intl";
import styles from "./ContactForm.module.scss";
import { useMemo } from "react";
import { contactFormSchema } from "../model/contact-form.schema";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { ContactFormValues } from "../model/contact-form.types";
import { ArrowUp } from "lucide-react";

interface ContactFormProps {
  className?: string;
}

function ContactForm({
  className = ''
}: ContactFormProps) {

  const t = useTranslations('ContactForm')

  const schema = useMemo(() =>
    contactFormSchema({
      nameRequired: t('validation.nameRequired'),
      nameMin: t('validation.nameMin'),
      nameMax: t('validation.nameMax'),
      emailRequired: t('validation.emailRequired'),
      emailInvalid: t('validation.emailInvalid'),
      emailMax: t('validation.emailMax'),
      messageRequired: t('validation.messageRequired'),
      messageMin: t('validation.messageMin'),
      messageMax: t('validation.messageMax'),
    }),
    [t]
  )

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
    mode: 'onTouched',
    reValidateMode: 'onChange',
    defaultValues: {
      name: '',
      email: '',
      message: ''
    }
  })

  const onSubmit = async (data: ContactFormValues) => {
    try {
      console.log(data);

      // const response = await fetch('/api/contact', {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify(data),
      // });

      // if (!response.ok) {
      //   throw new Error('Failed to send message');
      // }

      reset();
    } catch (error) {
      console.error('Failed to send message:', error);
    }
  }

  const classes = [
    styles.contactForm,
    className
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <form
      className={classes}
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      <div className={styles.contactForm__wrap}>
        <div className={styles.contactForm__field}>
          <label
            htmlFor="name"
            className={styles.contactForm__label}
          >
            {t('fields.name')}
          </label>
          <input
            type="text"
            id="name"
            placeholder={t('placeholders.name')}
            className={styles.contactForm__input}
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
            {...register('name')}
          />

          {errors.name &&
            <p
              id="name-error"
              className={styles.contactForm__error}
              role="alert"
            >
              {errors.name.message}
            </p>}
        </div>

        <div className={styles.contactForm__field}>
          <label
            htmlFor="email"
            className={styles.contactForm__label}
          >
            {t('fields.email')}
          </label>
          <input
            type="email"
            id="email"
            placeholder={t('placeholders.email')}
            className={styles.contactForm__input}
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
            {...register('email')}
          />

          {errors.email &&
            <p
              id="email-error"
              role="alert"
              className={styles.contactForm__error}
            >
              {errors.email.message}</p>}
        </div>
      </div>

      <div className={styles.contactForm__field}>
        <label
          htmlFor="message"
          className={styles.contactForm__label}
        >
          {t('fields.message')}
        </label>
        <textarea
          id="message"
          placeholder={t('placeholders.message')}
          className={styles.contactForm__textarea}
          rows={5}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
          {...register('message')}
        />

        {errors.message &&
          <p
            id="message-error"
            role="alert"
            className={styles.contactForm__error}
          >{errors.message.message}
          </p>}
      </div>

      <button
        type="submit"
        className={styles.contactForm__button}
        disabled={isSubmitting}
      >
        <span className={styles['contactForm__button-text']}>
          {isSubmitting ? `${t('sending')}` : `${t('submit')}`}
        </span>
        <span
          aria-hidden='true'
          className={styles['contactForm__button-icon']}
        >
          {<ArrowUp size={20} />}
        </span>
      </button>
    </form>
  );
}

export default ContactForm;