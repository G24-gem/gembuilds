import React from 'react';
import { STACK_ITEMS } from '../data/portfolio';
import { StackLogo } from './BrandIcons';

export function StackMarquee() {
  const renderSet = (setKey: string, isDuplicate: boolean) => (
    <div
      aria-hidden={isDuplicate || undefined}
      className="flex shrink-0 items-center gap-10 pr-10"
    >
      {STACK_ITEMS.map((item) => (
        <div
          key={`${setKey}-${item.id}`}
          data-testid={isDuplicate ? undefined : `stack-item-${item.id}`}
          className="group/item flex shrink-0 cursor-default items-center gap-3 py-1.5 text-[14px] font-medium text-[var(--ink)]/90 transition-all duration-300 ease-out hover:text-[var(--ink)]"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] transition-all duration-300 ease-out group-hover/item:-translate-y-0.5 group-hover/item:scale-105 group-hover/item:border-[var(--underline)]">
            <StackLogo id={item.id} size={20} />
          </span>
          <span className="whitespace-nowrap tracking-[-0.01em]">{item.name}</span>
        </div>
      ))}
    </div>
  );

  return (
    <div
      className="marquee-container relative overflow-hidden py-3"
      aria-label="Technology stack logos"
    >
      {/* Theme-matched left & right edge fade scrims */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14"
        style={{
          background: 'linear-gradient(to right, var(--bg) 12%, transparent)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14"
        style={{
          background: 'linear-gradient(to left, var(--bg) 12%, transparent)',
        }}
      />

      <div className="marquee-track items-center" data-testid="stack-marquee-track">
        {renderSet('primary', false)}
        {renderSet('duplicate', true)}
      </div>
    </div>
  );
}
