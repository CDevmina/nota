'use client';

import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { subscribeSchema, type SubscribeInput } from '@/lib/subscribe-schema';
import type { OrderModal as WaitlistContent } from '@/lib/types';

const OPEN_EVENT = 'waitlist:open';

/**
 * Any button on the page that opens the waitlist. They share one dialog by
 * sending an event, so the header, the mobile menu and the closing section
 * don't each carry their own copy of the form.
 */
export function WaitlistButton({
  label,
  className = '',
}: {
  label: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      className={`button ${className}`}
      onClick={(e) => window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: e.currentTarget }))}
    >
      {label}
    </button>
  );
}

type Status = 'idle' | 'sending' | 'success' | 'error';

/**
 * The waitlist dialog, rendered once per page. Uses the native <dialog>, so
 * focus trapping, Escape and the backdrop come from the browser; focus goes
 * back to whichever button opened it.
 */
export function WaitlistDialog({ content }: { content: WaitlistContent }) {
  const ref = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [status, setStatus] = useState<Status>('idle');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SubscribeInput>({ resolver: zodResolver(subscribeSchema) });

  useEffect(() => {
    const open = (e: Event) => {
      opener.current = (e as CustomEvent<HTMLElement>).detail ?? null;
      setStatus('idle');
      reset();
      ref.current?.showModal();
    };
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, [reset]);

  const onSubmit = async (values: SubscribeInput) => {
    setStatus('sending');
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      setStatus(res.ok ? 'success' : 'error');
      if (res.ok) reset();
    } catch {
      setStatus('error');
    }
  };

  return (
    <dialog
      ref={ref}
      className="waitlist"
      aria-labelledby="waitlist-title"
      onClose={() => opener.current?.focus()}
      onClick={(e) => {
        // A click on the backdrop lands on the dialog element itself.
        if (e.target === e.currentTarget) ref.current?.close();
      }}
    >
      <div className="waitlist__inner">
        <h2 id="waitlist-title" className="waitlist__title">
          {content.title}
        </h2>
        {content.description ? <p className="waitlist__text">{content.description}</p> : null}

        {status === 'success' ? (
          <p role="status" className="waitlist__done">
            {content.successMessage}
          </p>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="waitlist__form">
            <label htmlFor="waitlist-email" className="sr-only">
              {content.emailPlaceholder}
            </label>
            <input
              {...register('email')}
              id="waitlist-email"
              type="email"
              autoComplete="email"
              placeholder={content.emailPlaceholder}
              aria-invalid={errors.email ? 'true' : undefined}
              aria-describedby={errors.email ? 'waitlist-error' : undefined}
              className="waitlist__input"
            />
            {/* Honeypot. Hidden from people, tempting to bots. */}
            <input
              {...register('smartToken')}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="sr-only"
            />
            {errors.email ? (
              <p id="waitlist-error" className="waitlist__error">
                {content.requiredMessage}
              </p>
            ) : null}
            {status === 'error' ? (
              <p role="alert" className="waitlist__error">
                {content.errorMessage}
              </p>
            ) : null}
            <button type="submit" disabled={status === 'sending'} className="button button--full">
              {content.submitLabel}
            </button>
          </form>
        )}

        <button type="button" onClick={() => ref.current?.close()} className="waitlist__close">
          {content.closeLabel}
        </button>
      </div>
    </dialog>
  );
}
