'use client';

import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useRef, useState, type FormEvent } from 'react';
import { profile } from '@/content/profile';
import { contactSchema, MIN_FILL_MS, type ContactField } from '@/lib/contact-schema';

type Status = 'idle' | 'sending' | 'success' | 'error';

const EMAILJS = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? '',
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? '',
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? '',
};
const configured = Boolean(EMAILJS.serviceId && EMAILJS.templateId && EMAILJS.publicKey);

export function Contact() {
  const t = useTranslations('contact');
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const lastSent = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError(null);
    const fd = new FormData(e.currentTarget);
    const parsed = contactSchema.safeParse({
      name: fd.get('name'),
      email: fd.get('email'),
      subject: fd.get('subject'),
      message: fd.get('message'),
      website: fd.get('website') ?? '',
      // Début du chargement de la page : un humain met plus de 3 s à remplir le formulaire.
      startedAt: Math.round(performance.timeOrigin),
    });

    if (!parsed.success) {
      const next: Partial<Record<ContactField, string>> = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (field === 'website') return setFormError(t('errors.spam'));
        if (field === 'name' || field === 'email' || field === 'subject' || field === 'message') next[field] = t(`errors.${field}`);
      }
      setErrors(next);
      const first = Object.keys(next)[0];
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setErrors({});
    const now = Date.now();
    if (now - parsed.data.startedAt < MIN_FILL_MS) return setFormError(t('errors.spam'));
    if (now - lastSent.current < 60_000) return setFormError(t('errors.rate'));
    if (!configured) return setFormError(t('errors.notConfigured', { email: profile.email }));

    setStatus('sending');
    try {
      const emailjs = (await import('@emailjs/browser')).default;
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        { from_name: parsed.data.name, reply_to: parsed.data.email, subject: parsed.data.subject, message: parsed.data.message },
        { publicKey: EMAILJS.publicKey, limitRate: { id: 'portfolio-contact', throttle: 60_000 } },
      );
      lastSent.current = Date.now();
      setStatus('success');
      formRef.current?.reset();
    } catch (err) {
      console.error('[contact] EmailJS', err);
      setStatus('error');
      setFormError(t('errors.server', { email: profile.email }));
    }
  }

  const field = (name: ContactField, label: string, props: Record<string, unknown> = {}, multiline = false) => {
    const id = `contact-${name}`;
    const err = errors[name];
    const Common = {
      id,
      name,
      className: 'field',
      'aria-invalid': err ? true : undefined,
      'aria-describedby': err ? `${id}-error` : undefined,
      disabled: status === 'sending',
      ...props,
    };
    return (
      <div className={multiline ? 'sm:col-span-2' : undefined}>
        <label htmlFor={id} className="mb-2 block text-[0.95rem]">
          {label}
        </label>
        {multiline ? <textarea rows={6} {...Common} /> : <input {...Common} />}
        {err ? (
          <p id={`${id}-error`} className="mt-2 text-[length:var(--step--1)] text-err">
            {err}
          </p>
        ) : null}
      </div>
    );
  };

  return (
    <div className="grid gap-14 md:grid-cols-12">
      <div className="md:col-span-5">
        <h2 id="contact-title" className="text-[length:var(--step-4)]">
          {t('title')}
        </h2>
        <p className="text-dim mt-5 max-w-md">{t('intro')}</p>
        <p className="text-dim mt-10 mb-3 text-[length:var(--step--1)]">{t('direct')}</p>
        <ul className="grid gap-2 text-[length:var(--step-1)]">
          <li>
            <a className="link-underline" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </li>
          <li>
            <a className="link-underline" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a className="link-underline" href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </li>
        </ul>
        <p className="text-dim mt-8 text-[length:var(--step--1)]">{t('location')}</p>
      </div>

      <div className="md:col-span-7">
        {status === 'success' ? (
          <div className="panel flex items-start gap-4 p-8" role="status">
            <CheckCircle2 className="text-ok mt-1 shrink-0" aria-hidden />
            <p>{t('success')}</p>
          </div>
        ) : (
          <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2" aria-labelledby="contact-title">
            {field('name', t('name'), { autoComplete: 'name', maxLength: 80 })}
            {field('email', t('email'), { type: 'email', autoComplete: 'email', inputMode: 'email', maxLength: 160 })}
            <div className="sm:col-span-2">{field('subject', t('subject'), { maxLength: 120 })}</div>
            {field('message', t('message'), { maxLength: 4000 }, true)}
            <div className="sr-only" aria-hidden>
              <label htmlFor="contact-website">{t('honeypot')}</label>
              <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
            </div>
            <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
              <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                {status === 'sending' ? <Loader2 size={16} className="animate-spin" aria-hidden /> : <Send size={16} aria-hidden />}
                {status === 'sending' ? t('sending') : t('send')}
              </button>
              <p role="alert" className="text-err text-[0.95rem]">
                {formError}
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
