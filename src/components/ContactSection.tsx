import { useState, useEffect, type FormEvent } from 'react';
import { CheckCircle2, Info, Mail, Phone, AlertCircle } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
} from '../config/contact';
import Reveal from './Reveal';

interface FormState {
  nom: string;
  email: string;
  etablissement: string;
  profil: string;
  objet: string;
  message: string;
  consent: boolean;
  honeypot: string;
}

const INITIAL_FORM: FormState = {
  nom: '',
  email: '',
  etablissement: '',
  profil: '',
  objet: '',
  message: '',
  consent: false,
  honeypot: '',
};

export default function ContactSection() {
  const { lang, t } = useLanguage();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errorKey, setErrorKey] = useState<
    'missing' | 'invalidEmail' | 'consentRequired' | 'sendFailed' | null
  >(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deliveryMode, setDeliveryMode] = useState<'direct' | 'mailto' | null>(
    null,
  );
  const [mailtoHref, setMailtoHref] = useState<string | null>(null);

  useEffect(() => {
    setErrorKey(null);
  }, [lang]);

  const buildMailtoUrl = (data: FormState) => {
    const profileLabel =
      t.contact.profileOptions.find((p) => p.value === data.profil)?.label ||
      data.profil;
    const subjectLabel =
      t.contact.subjectOptions.find((s) => s.value === data.objet)?.label ||
      data.objet;

    const mailSubject = `[ONCORYTHM] ${subjectLabel} — ${data.etablissement}`;
    const mailBody = [
      `${t.contact.labels.name}: ${data.nom}`,
      `${t.contact.labels.email}: ${data.email}`,
      `${t.contact.labels.facility}: ${data.etablissement}`,
      `${t.contact.labels.profile}: ${profileLabel}`,
      `${t.contact.labels.subject}: ${subjectLabel}`,
      '',
      `${t.contact.labels.message}:`,
      data.message,
    ].join('\n');

    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorKey(null);

    // Champ caché anti-spam
    if (form.honeypot.trim() !== '') {
      return;
    }

    const nom = form.nom.trim();
    const email = form.email.trim();
    const etablissement = form.etablissement.trim();
    const profil = form.profil.trim();
    const objet = form.objet.trim();
    const message = form.message.trim();

    if (!nom || !email || !etablissement || !profil || !objet || !message) {
      setErrorKey('missing');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrorKey('invalidEmail');
      return;
    }

    if (!form.consent) {
      setErrorKey('consentRequired');
      return;
    }

    const generatedMailto = buildMailtoUrl({
      ...form,
      nom,
      email,
      etablissement,
      profil,
      objet,
      message,
    });
    setMailtoHref(generatedMailto);
    setIsSubmitting(true);

    try {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 3500);

      const profileLabel =
        t.contact.profileOptions.find((p) => p.value === profil)?.label ||
        profil;
      const subjectLabel =
        t.contact.subjectOptions.find((s) => s.value === objet)?.label || objet;

      const response = await fetch(
        `https://formsubmit.co/ajax/${CONTACT_EMAIL}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: nom,
            email,
            organization: etablissement,
            profile: profileLabel,
            subject: subjectLabel,
            message,
            _subject: `[ONCORYTHM] ${subjectLabel} — ${etablissement}`,
            _honey: form.honeypot,
          }),
          signal: controller.signal,
        },
      );

      window.clearTimeout(timeoutId);

      const result = await response.json().catch(() => null);
      const isDelivered =
        response.ok &&
        result &&
        (result.success === true || result.success === 'true');

      if (isDelivered) {
        setDeliveryMode('direct');
        setForm(INITIAL_FORM);
      } else {
        // Fallback mailto lorsque le service externe ne peut pas acheminer vers l'adresse provisoire
        const link = document.createElement('a');
        link.href = generatedMailto;
        link.style.display = 'none';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setDeliveryMode('mailto');
        setForm(INITIAL_FORM);
      }
    } catch {
      try {
        const link = document.createElement('a');
        link.href = generatedMailto;
        link.style.display = 'none';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setDeliveryMode('mailto');
        setForm(INITIAL_FORM);
      } catch {
        setErrorKey('sendFailed');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-b border-[#D3B9FF]/60 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-[#5E4785]">
                {t.contact.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#3D2A5C] text-balance">
                {t.contact.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A3B63]">
                {t.contact.lead}
              </p>

              <div className="mt-6 rounded-2xl border border-[#D3B9FF] bg-[#F5F0FF] p-5 space-y-3">
                <div className="flex items-start gap-2.5 text-sm font-medium text-[#3D2A5C]">
                  <Info
                    className="h-4 w-4 mt-0.5 text-[#3D2A5C] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{t.contact.healthNotice}</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-[#4A3B63]">
                  <Mail
                    className="h-4 w-4 text-[#5E4785] shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="font-semibold text-[#3D2A5C] hover:underline underline-offset-4"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-[#4A3B63]">
                  <Phone
                    className="h-4 w-4 text-[#5E4785] shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href={CONTACT_PHONE_HREF}
                    className="font-semibold text-[#3D2A5C] hover:underline underline-offset-4 tabular-nums"
                  >
                    {CONTACT_PHONE}
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#D3B9FF] bg-[#FAF8FC] p-6 sm:p-8 shadow-[0_12px_36px_-18px_rgba(61,42,92,0.12)]">
                {deliveryMode ? (
                  <div className="space-y-5 py-3">
                    <div className="flex items-start gap-3 text-[#3D2A5C]">
                      <CheckCircle2
                        className="h-6 w-6 text-[#3D2A5C] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-display text-lg font-bold">
                          {t.contact.successTitle}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#4A3B63]">
                          {deliveryMode === 'direct'
                            ? t.contact.successBodyDirect
                            : t.contact.successBodyMailto}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      {deliveryMode === 'mailto' && mailtoHref && (
                        <a
                          href={mailtoHref}
                          className="inline-flex items-center gap-2 rounded-xl bg-[#3D2A5C] px-5 py-2.5 min-h-[44px] text-sm font-semibold text-white hover:bg-[#2F1F4A] transition-colors"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          <span>{t.contact.mailtoFallbackLink}</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setDeliveryMode(null);
                          setMailtoHref(null);
                        }}
                        className="inline-flex items-center rounded-xl border border-[#D3B9FF] bg-white px-5 py-2.5 min-h-[44px] text-sm font-semibold text-[#3D2A5C] hover:bg-[#F5F0FF] transition-colors cursor-pointer"
                      >
                        {t.contact.resetButton}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    {/* Champ caché anti-spam */}
                    <div
                      aria-hidden="true"
                      className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
                    >
                      <label htmlFor="contact-company-website">
                        Ne pas remplir
                      </label>
                      <input
                        id="contact-company-website"
                        name="_gotcha"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={form.honeypot}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            honeypot: e.target.value,
                          }))
                        }
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-nom"
                          className="block text-sm font-semibold text-[#3D2A5C]"
                        >
                          {t.contact.labels.name} *
                        </label>
                        <input
                          id="contact-nom"
                          name="nom"
                          type="text"
                          required
                          value={form.nom}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, nom: e.target.value }))
                          }
                          placeholder={t.contact.placeholders.name}
                          className="mt-1.5 w-full rounded-xl border border-[#D3B9FF] bg-white px-3.5 py-2.5 min-h-[44px] text-sm text-[#2F2244] placeholder:text-[#7A6B93] focus:border-[#3D2A5C] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-semibold text-[#3D2A5C]"
                        >
                          {t.contact.labels.email} *
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              email: e.target.value,
                            }))
                          }
                          placeholder={t.contact.placeholders.email}
                          className="mt-1.5 w-full rounded-xl border border-[#D3B9FF] bg-white px-3.5 py-2.5 min-h-[44px] text-sm text-[#2F2244] placeholder:text-[#7A6B93] focus:border-[#3D2A5C] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-etablissement"
                        className="block text-sm font-semibold text-[#3D2A5C]"
                      >
                        {t.contact.labels.facility} *
                      </label>
                      <input
                        id="contact-etablissement"
                        name="etablissement"
                        type="text"
                        required
                        value={form.etablissement}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            etablissement: e.target.value,
                          }))
                        }
                        placeholder={t.contact.placeholders.facility}
                        className="mt-1.5 w-full rounded-xl border border-[#D3B9FF] bg-white px-3.5 py-2.5 min-h-[44px] text-sm text-[#2F2244] placeholder:text-[#7A6B93] focus:border-[#3D2A5C] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-profil"
                          className="block text-sm font-semibold text-[#3D2A5C]"
                        >
                          {t.contact.labels.profile} *
                        </label>
                        <select
                          id="contact-profil"
                          name="profil"
                          required
                          value={form.profil}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              profil: e.target.value,
                            }))
                          }
                          className="mt-1.5 w-full rounded-xl border border-[#D3B9FF] bg-white px-3.5 py-2.5 min-h-[44px] text-sm text-[#2F2244] focus:border-[#3D2A5C] focus:outline-none"
                        >
                          <option value="">
                            {t.contact.placeholders.profileSelect}
                          </option>
                          {t.contact.profileOptions.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-objet"
                          className="block text-sm font-semibold text-[#3D2A5C]"
                        >
                          {t.contact.labels.subject} *
                        </label>
                        <select
                          id="contact-objet"
                          name="objet"
                          required
                          value={form.objet}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              objet: e.target.value,
                            }))
                          }
                          className="mt-1.5 w-full rounded-xl border border-[#D3B9FF] bg-white px-3.5 py-2.5 min-h-[44px] text-sm text-[#2F2244] focus:border-[#3D2A5C] focus:outline-none"
                        >
                          <option value="">
                            {t.contact.placeholders.subjectSelect}
                          </option>
                          {t.contact.subjectOptions.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-semibold text-[#3D2A5C]"
                      >
                        {t.contact.labels.message} *
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        required
                        value={form.message}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            message: e.target.value,
                          }))
                        }
                        placeholder={t.contact.placeholders.message}
                        className="mt-1.5 w-full rounded-xl border border-[#D3B9FF] bg-white px-3.5 py-2.5 text-sm text-[#2F2244] placeholder:text-[#7A6B93] focus:border-[#3D2A5C] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          name="consent"
                          checked={form.consent}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              consent: e.target.checked,
                            }))
                          }
                          className="mt-0.5 h-4 w-4 rounded border-[#B69AE8] accent-[#3D2A5C] shrink-0"
                        />
                        <span className="text-sm leading-snug text-[#3D2A5C]">
                          {t.contact.labels.consent} *
                        </span>
                      </label>
                      <p className="text-xs font-medium text-[#5E4785] pl-7">
                        {t.contact.healthNotice}
                      </p>
                    </div>

                    {errorKey && (
                      <div
                        role="alert"
                        className="rounded-xl border border-[#D497A6] bg-[#FDF4F6] px-4 py-3 text-sm font-medium text-[#7A233A] space-y-2"
                      >
                        <div className="flex items-start gap-2">
                          <AlertCircle
                            className="h-4 w-4 mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{t.contact.errors[errorKey]}</span>
                        </div>
                        {errorKey === 'sendFailed' && mailtoHref && (
                          <a
                            href={mailtoHref}
                            className="inline-flex items-center gap-1.5 underline font-semibold text-[#7A233A]"
                          >
                            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{t.contact.mailtoFallbackLink}</span>
                          </a>
                        )}
                      </div>
                    )}

                    <div className="pt-1">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex items-center justify-center rounded-xl bg-[#3D2A5C] px-7 py-3 min-h-[44px] text-sm font-semibold text-white hover:bg-[#2F1F4A] disabled:opacity-60 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D2A5C]"
                      >
                        {isSubmitting
                          ? t.contact.submittingButton
                          : t.contact.submitButton}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
