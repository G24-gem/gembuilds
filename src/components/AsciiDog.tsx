import React, { useEffect, useState } from 'react';
import { buildAsciiDogFrame, getDogTailSequenceStep } from '../utils/portfolio';

export function AsciiDog() {
  const [tailStep, setTailStep] = useState(0);
  const [isBlinking, setIsBlinking] = useState(false);
  const [isExcited, setIsExcited] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener?.('change', handler);
    return () => mq.removeEventListener?.('change', handler);
  }, []);

  // Lively pendulum tail wag (faster when hovered/clicked)
  useEffect(() => {
    if (prefersReduced) return;
    const intervalMs = isExcited ? 110 : 210;
    const timer = window.setInterval(() => {
      setTailStep((prev) => (prev + 1) % 4);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [isExcited, prefersReduced]);

  // Natural blinking eye rhythm with occasional quick double-blink
  useEffect(() => {
    if (prefersReduced) return;
    let blinkTimeout: number;
    let unblinkTimeout: number;
    let doubleTimeout: number;
    let doubleUnblinkTimeout: number;
    let cancelled = false;

    const scheduleBlink = (delayMs: number) => {
      blinkTimeout = window.setTimeout(() => {
        if (cancelled) return;
        setIsBlinking(true);

        unblinkTimeout = window.setTimeout(() => {
          if (cancelled) return;
          setIsBlinking(false);

          // 30% chance of a playful double blink
          const shouldDouble = Math.random() < 0.3;
          if (shouldDouble) {
            doubleTimeout = window.setTimeout(() => {
              if (cancelled) return;
              setIsBlinking(true);
              doubleUnblinkTimeout = window.setTimeout(() => {
                if (cancelled) return;
                setIsBlinking(false);
                scheduleBlink(2600 + Math.random() * 2000);
              }, 130);
            }, 130);
          } else {
            scheduleBlink(2200 + Math.random() * 2200);
          }
        }, 150);
      }, delayMs);
    };

    scheduleBlink(1200);

    return () => {
      cancelled = true;
      window.clearTimeout(blinkTimeout);
      window.clearTimeout(unblinkTimeout);
      window.clearTimeout(doubleTimeout);
      window.clearTimeout(doubleUnblinkTimeout);
    };
  }, [prefersReduced]);

  const handlePet = () => {
    setIsExcited(true);
    setIsBlinking(true);
    window.setTimeout(() => setIsBlinking(false), 160);
    window.setTimeout(() => setIsExcited(false), 1100);
  };

  const tailPos = getDogTailSequenceStep(tailStep);
  const frame = buildAsciiDogFrame(tailPos, isBlinking);

  return (
    <button
      type="button"
      onClick={handlePet}
      onMouseEnter={() => setIsExcited(true)}
      onMouseLeave={() => setIsExcited(false)}
      aria-label="Animated ASCII dog — click to pet"
      title="Woof! Click to pet"
      data-testid="ascii-dog"
      data-blinking={isBlinking ? 'true' : 'false'}
      data-tail={frame.tailBase}
      className="group relative -mt-1 inline-flex shrink-0 cursor-pointer items-center rounded-md px-1.5 py-0.5 text-left transition-colors duration-200 hover:bg-[var(--surface)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
    >
      <pre
        aria-hidden="true"
        className="m-0 select-none whitespace-pre font-mono text-[8.5px] font-medium leading-[1.08] tracking-normal text-[var(--ink)] sm:text-[10.5px]"
      >
        <span className="block">
          {frame.row0.slice(0, 8)}
          <span className="font-bold text-[var(--accent)]">{frame.row0.slice(8)}</span>
        </span>
        <span className="block">
          <span className="text-[var(--accent)]">{frame.row1Prefix.slice(0, 1)}</span>
          <span>{frame.row1Prefix.slice(1)}</span>
          <span
            data-testid="ascii-dog-eye"
            className={`inline-block font-bold ${
              isBlinking ? 'text-[var(--accent)]' : 'text-[var(--ink)]'
            }`}
          >
            {frame.eye}
          </span>
          {frame.row1Body}
          <span data-testid="ascii-dog-tail" className="font-bold text-[var(--accent)]">
            {frame.tailBase}
          </span>
        </span>
        <span className="block text-[var(--ink)] opacity-90">{frame.row2}</span>
        <span className="block text-[var(--ink)] opacity-90">{frame.row3}</span>
      </pre>
    </button>
  );
}
