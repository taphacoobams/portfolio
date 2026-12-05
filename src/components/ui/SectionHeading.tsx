import type { ReactNode } from 'react';
import { cx } from '@/lib/utils';

export function SectionHeading({
  id,
  index,
  title,
  intro,
  className,
  children,
}: {
  id?: string;
  index?: string;
  title: string;
  intro?: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cx('grid gap-6 md:grid-cols-12 md:items-end', className)}>
      <div className="md:col-span-7">
        {index ? (
          <p className="text-dim mb-4 text-[length:var(--step--1)]" aria-hidden>
            {index}
          </p>
        ) : null}
        <h2 id={id} className="text-[length:var(--step-4)]">
          {title}
        </h2>
      </div>
      {intro || children ? (
        <div className="text-dim max-w-xl md:col-span-5 md:justify-self-end">
          {intro ? <p>{intro}</p> : null}
          {children}
        </div>
      ) : null}
    </div>
  );
}
