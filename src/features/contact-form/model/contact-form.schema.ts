import * as yup from 'yup';

export interface ContactFormMessages {
  nameRequired: string;
  nameMin: string;
  nameMax: string;
  emailRequired: string;
  emailInvalid: string;
  emailMax: string;
  messageRequired: string;
  messageMin: string;
  messageMax: string;
}

export const contactFormSchema = (
  messages: ContactFormMessages
) => {
  return yup.object({
    name: yup
      .string()
      .trim()
      .required(messages.nameRequired)
      .min(2, messages.nameMin)
      .max(50, messages.nameMax),

    email: yup
      .string()
      .trim()
      .required(messages.emailRequired)
      .email(messages.emailInvalid)
      .max(254, messages.emailMax),

    message: yup
      .string()
      .trim()
      .required(messages.messageRequired)
      .min(10, messages.messageMin)
      .max(1000, messages.messageMax)
  })
}