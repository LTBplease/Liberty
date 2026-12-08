import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Mail, MapPin, Phone } from 'lucide-react';
import type { Language, LocalizedContent } from '../data/brandData';
import {
  validateContactForm,
  type ContactFormErrors,
} from '../utils/contactValidation';

interface ContactSectionProps {
  lang: Language;
  content: LocalizedContent;
}

interface SubmittedInquiry {
  name: string;
  email: string;
  subjectIndex: number;
  message: string;
}

export function ContactSection({ lang, content }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subjectIndex, setSubjectIndex] = useState(0);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [hasSubmittedError, setHasSubmittedError] = useState(false);
  const [submittedData, setSubmittedData] = useState<SubmittedInquiry | null>(
    null
  );

  const selectedSubject =
    content.contact.form.subjectOptions[subjectIndex] ??
    content.contact.form.subjectOptions[0];

  // Re-translate active validation errors seamlessly if the user toggles VO <-> VF
  useEffect(() => {
    if (!hasSubmittedError) return;
    const validation = validateContactForm(
      { name, email, subject: selectedSubject, message },
      lang
    );
    setErrors(validation.errors);
  }, [lang, hasSubmittedError, name, email, selectedSubject, message]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(
      { name, email, subject: selectedSubject, message },
      lang
    );

    if (!validation.isValid) {
      setHasSubmittedError(true);
      setErrors(validation.errors);
      return;
    }

    setHasSubmittedError(false);
    setErrors({});
    setSubmittedData({
      name: validation.sanitized.name,
      email: validation.sanitized.email,
      subjectIndex,
      message: validation.sanitized.message,
    });
    setName('');
    setEmail('');
    setSubjectIndex(0);
    setMessage('');
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 border-t border-[#B49A67]/20 bg-[#101010] py-24 text-[#F3EFE4] md:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Contact Details Placeholders & Instagram */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-[0.26em] text-[#B49A67] uppercase">
                {content.contact.kicker}
              </p>
              <h2
                id="contact-heading"
                className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#F3EFE4] text-balance sm:text-5xl"
              >
                {content.contact.heading}
              </h2>
              <p className="mt-5 text-[15px] leading-[1.8] text-[#D8D0BF]">
                {content.contact.intro}
              </p>

              <dl className="mt-10 space-y-6 border-t border-[#F3EFE4]/15 pt-8 text-sm">
                <div className="flex items-start gap-4">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#B49A67]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-[11px] font-medium tracking-[0.2em] text-[#77766F] uppercase">
                      {content.contact.locationLabel}
                    </dt>
                    <dd className="mt-1 text-[#F3EFE4]">
                      {content.brand.locationPlaceholder}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#B49A67]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-[11px] font-medium tracking-[0.2em] text-[#77766F] uppercase">
                      {content.contact.emailLabel}
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={`mailto:${content.brand.emailPlaceholder}`}
                        className="text-[#F3EFE4] transition-colors hover:text-[#B49A67] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B49A67]"
                      >
                        {content.brand.emailPlaceholder}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#B49A67]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-[11px] font-medium tracking-[0.2em] text-[#77766F] uppercase">
                      {content.contact.phoneLabel}
                    </dt>
                    <dd className="mt-1 tabular-nums text-[#F3EFE4]">
                      {content.brand.phonePlaceholder}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-10 border-t border-[#F3EFE4]/15 pt-8">
              <p className="text-[11px] font-medium tracking-[0.2em] text-[#77766F] uppercase">
                {content.contact.instagramLabel}
              </p>
              <a
                href={content.brand.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-[44px] items-center gap-2 font-serif text-2xl text-[#F3EFE4] transition-colors hover:text-[#B49A67] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B49A67]"
              >
                <span>{content.brand.instagramHandle}</span>
                <ArrowUpRight className="h-4 w-4 text-[#B49A67]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Validated Minimalist Contact Form */}
          <div className="border border-[#B49A67]/25 bg-[#10291D]/35 p-8 md:p-10 lg:col-span-7">
            {submittedData ? (
              <div
                role="status"
                aria-live="polite"
                className="flex h-full flex-col justify-center py-8"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center border border-[#B49A67] text-[#B49A67]">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </div>

                <h3 className="mt-6 font-serif text-3xl font-medium text-[#F3EFE4]">
                  {content.contact.form.confirmationTitle}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[#D8D0BF]">
                  {content.contact.form.confirmationBodyPrefix}{' '}
                  {submittedData.name}. {content.contact.form.confirmationBodyMiddle}{' '}
                  <span className="text-[#F3EFE4]">
                    {content.contact.form.subjectOptions[submittedData.subjectIndex] ??
                      content.contact.form.subjectOptions[0]}
                  </span>{' '}
                  {content.contact.form.confirmationBodySuffix}
                </p>

                <div className="mt-6 border-t border-[#F3EFE4]/15 pt-5 text-xs text-[#D8D0BF]/90">
                  <p>
                    {content.contact.form.replyAddressLabel}:{' '}
                    {submittedData.email}
                  </p>
                  <p className="mt-2 italic text-[#D8D0BF]/80">
                    {content.contact.form.quoteOpen}
                    {submittedData.message}
                    {content.contact.form.quoteClose}
                  </p>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => setSubmittedData(null)}
                    className="min-h-[44px] border border-[#B49A67] px-6 py-2.5 text-xs font-medium tracking-[0.2em] text-[#F3EFE4] uppercase transition-colors hover:bg-[#B49A67] hover:text-[#101010] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B49A67]"
                  >
                    {content.contact.form.resetButton}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] font-medium tracking-[0.2em] text-[#D8D0BF] uppercase"
                    >
                      {content.contact.form.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) {
                          setErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder={content.contact.form.namePlaceholder}
                      className="mt-2 min-h-[44px] w-full border border-[#F3EFE4]/20 bg-[#101010]/70 px-4 py-3 text-sm text-[#F3EFE4] placeholder-[#77766F] transition-colors focus:border-[#B49A67] focus:outline-none"
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        className="mt-2 text-xs text-[#E5B887]"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] font-medium tracking-[0.2em] text-[#D8D0BF] uppercase"
                    >
                      {content.contact.form.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder={content.contact.form.emailPlaceholder}
                      className="mt-2 min-h-[44px] w-full border border-[#F3EFE4]/20 bg-[#101010]/70 px-4 py-3 text-sm text-[#F3EFE4] placeholder-[#77766F] transition-colors focus:border-[#B49A67] focus:outline-none"
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        className="mt-2 text-xs text-[#E5B887]"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-[11px] font-medium tracking-[0.2em] text-[#D8D0BF] uppercase"
                  >
                    {content.contact.form.subjectLabel}
                  </label>
                  <select
                    id="contact-subject"
                    name="subject"
                    value={subjectIndex}
                    onChange={(e) => setSubjectIndex(Number(e.target.value))}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={
                      errors.subject ? 'contact-subject-error' : undefined
                    }
                    className="mt-2 min-h-[44px] w-full border border-[#F3EFE4]/20 bg-[#101010]/90 px-4 py-3 text-sm text-[#F3EFE4] transition-colors focus:border-[#B49A67] focus:outline-none"
                  >
                    {content.contact.form.subjectOptions.map((option, idx) => (
                      <option key={idx} value={idx}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      className="mt-2 text-xs text-[#E5B887]"
                    >
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] font-medium tracking-[0.2em] text-[#D8D0BF] uppercase"
                  >
                    {content.contact.form.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? 'contact-message-error' : undefined
                    }
                    placeholder={content.contact.form.messagePlaceholder}
                    className="mt-2 w-full border border-[#F3EFE4]/20 bg-[#101010]/70 px-4 py-3 text-sm text-[#F3EFE4] placeholder-[#77766F] transition-colors focus:border-[#B49A67] focus:outline-none"
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-2 text-xs text-[#E5B887]"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-[#77766F]">
                    {content.contact.form.originNote}
                  </p>
                  <button
                    type="submit"
                    className="min-h-[48px] border border-[#B49A67] bg-[#B49A67] px-8 py-3 text-xs font-semibold tracking-[0.2em] text-[#101010] uppercase transition-colors duration-150 hover:bg-[#F3EFE4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B49A67]"
                  >
                    {content.contact.form.submitButton}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
