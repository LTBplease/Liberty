import type { Language, ProjectCategoryId, ProjectStudy } from '../data/brandData';

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export interface ContactValidationResult {
  isValid: boolean;
  errors: ContactFormErrors;
  sanitized: ContactFormValues;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const VALIDATION_MESSAGES: Record<
  Language,
  {
    nameRequired: string;
    emailRequired: string;
    emailInvalid: string;
    subjectRequired: string;
    messageShort: string;
  }
> = {
  fr: {
    nameRequired: 'Veuillez saisir votre nom (au moins 2 caractères).',
    emailRequired: 'Veuillez saisir votre adresse e-mail.',
    emailInvalid: 'Veuillez saisir une adresse e-mail valide.',
    subjectRequired: "Veuillez sélectionner ou saisir un objet d'échange.",
    messageShort: 'Veuillez rédiger un court message (au moins 10 caractères).',
  },
  en: {
    nameRequired: 'Please enter your name (at least 2 characters).',
    emailRequired: 'Please enter your email address.',
    emailInvalid: 'Please enter a valid email address.',
    subjectRequired: 'Please select or enter an inquiry subject.',
    messageShort: 'Please share a brief message (at least 10 characters).',
  },
};

export function validateContactForm(
  values: ContactFormValues,
  lang: Language = 'fr'
): ContactValidationResult {
  const copy = VALIDATION_MESSAGES[lang];
  const sanitized: ContactFormValues = {
    name: values.name.trim(),
    email: values.email.trim(),
    subject: values.subject.trim(),
    message: values.message.trim(),
  };

  const errors: ContactFormErrors = {};

  if (sanitized.name.length < 2) {
    errors.name = copy.nameRequired;
  }

  if (!sanitized.email) {
    errors.email = copy.emailRequired;
  } else if (!EMAIL_PATTERN.test(sanitized.email)) {
    errors.email = copy.emailInvalid;
  }

  if (!sanitized.subject) {
    errors.subject = copy.subjectRequired;
  }

  if (sanitized.message.length < 10) {
    errors.message = copy.messageShort;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitized,
  };
}

export function filterProjectStudies(
  studies: ProjectStudy[],
  categoryId: ProjectCategoryId
): ProjectStudy[] {
  if (categoryId === 'all') {
    return studies;
  }
  return studies.filter((study) => study.categoryId === categoryId);
}
