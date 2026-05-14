'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { ease } from '@/lib/ease';
import type { ContactPayload } from '@/app/api/contact/route';

type Status = 'idle' | 'submitting' | 'success' | 'error';

type Errors = Partial<Record<keyof ContactPayload, string>>;

const inputBase =
  'w-full rounded-xl border border-line bg-bg-elevated px-4 py-3 text-sm text-fg placeholder-fg-subtle outline-none transition-colors duration-150 focus:border-accent focus:ring-1 focus:ring-accent';

const labelBase = 'block text-[11px] font-medium uppercase tracking-[0.16em] text-fg-subtle mb-2';

export function ContactForm() {
  const t = useTranslations('contact.form');

  const [fields, setFields] = useState<ContactPayload>({
    name: '',
    email: '',
    category: 'general',
    message: '',
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');

  function set(key: keyof ContactPayload, value: string) {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function validate(): boolean {
    const next: Errors = {};
    if (!fields.name.trim()) next.name = t('required');
    if (!fields.email.trim()) {
      next.email = t('required');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
      next.email = t('invalidEmail');
    }
    if (!fields.message.trim()) next.message = t('required');
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setStatus('submitting');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      });
      setStatus(res.ok ? 'success' : 'error');
    } catch {
      setStatus('error');
    }
  }

  const categories = ['business', 'press', 'careers', 'general'] as const;

  return (
    <div className="rounded-2xl border border-line bg-bg-surface p-8 sm:p-10">
      <h2 className="font-display text-2xl font-semibold tracking-tightest sm:text-3xl">
        {t('heading')}
      </h2>

      <AnimatePresence mode="wait">
        {status === 'success' ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease }}
            className="mt-10 flex flex-col items-center gap-4 py-10 text-center"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease }}
              className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-bg-base text-2xl"
            >
              ✓
            </motion.div>
            <p className="font-display text-xl font-semibold tracking-tightest">
              {t('successTitle')}
            </p>
            <p className="text-sm text-fg-muted">{t('successBody')}</p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease }}
            onSubmit={handleSubmit}
            noValidate
            className="mt-8 space-y-6"
          >
            {/* Name + Email */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className={labelBase}>{t('name')}</label>
                <input
                  type="text"
                  placeholder={t('namePlaceholder')}
                  value={fields.name}
                  onChange={(e) => set('name', e.target.value)}
                  className={inputBase}
                  disabled={status === 'submitting'}
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>
                )}
              </div>
              <div>
                <label className={labelBase}>{t('email')}</label>
                <input
                  type="email"
                  placeholder={t('emailPlaceholder')}
                  value={fields.email}
                  onChange={(e) => set('email', e.target.value)}
                  className={inputBase}
                  disabled={status === 'submitting'}
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
                )}
              </div>
            </div>

            {/* Category */}
            <div>
              <label className={labelBase}>{t('category')}</label>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => set('category', cat)}
                    disabled={status === 'submitting'}
                    className={`rounded-full border px-4 py-1.5 text-xs font-medium uppercase tracking-wider transition-colors ${
                      fields.category === cat
                        ? 'border-accent bg-accent text-bg-base'
                        : 'border-line text-fg-muted hover:border-fg-muted hover:text-fg'
                    }`}
                  >
                    {t(`categoryOptions.${cat}`)}
                  </button>
                ))}
              </div>
            </div>

            {/* Message */}
            <div>
              <label className={labelBase}>{t('message')}</label>
              <textarea
                rows={6}
                placeholder={t('messagePlaceholder')}
                value={fields.message}
                onChange={(e) => set('message', e.target.value)}
                className={`${inputBase} resize-none`}
                disabled={status === 'submitting'}
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>
              )}
            </div>

            {/* Error banner */}
            {status === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400"
              >
                <strong>{t('errorTitle')}</strong> {t('errorBody')}
              </motion.div>
            )}

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={status === 'submitting'}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex h-12 w-full items-center justify-center rounded-full bg-accent text-sm font-semibold text-bg-base transition-colors hover:bg-accent-soft disabled:opacity-60"
            >
              {status === 'submitting' ? (
                <span className="flex items-center gap-2">
                  <motion.span
                    className="inline-block h-4 w-4 rounded-full border-2 border-bg-base/40 border-t-bg-base"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                  />
                  {t('submitting')}
                </span>
              ) : (
                `${t('submit')} →`
              )}
            </motion.button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
