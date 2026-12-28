import React, { useEffect } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex h-[88vh] w-full max-w-[820px] flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3 sm:px-5">
          <h2
            id="resume-modal-title"
            className="m-0 text-[14px] font-semibold tracking-[-0.01em] text-[var(--ink)]"
          >
            Gem Akinbo, Resume
          </h2>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFilename}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--btn-bg)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--btn-ink)] transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <Download size={13} strokeWidth={2} aria-hidden="true" />
              <span>Download PDF</span>
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-[12px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
            >
              <ExternalLink size={13} strokeWidth={1.8} aria-hidden="true" />
              <span className="hidden sm:inline">Open tab</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
            >
              <X size={15} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto bg-[var(--surface)] px-4 py-5 sm:px-6 sm:py-6">
          <div className="mx-auto flex max-w-[740px] flex-col gap-5">
            {[
              { src: '/assets/resume/page-1.png?v=2', label: 'Page 1 of 2' },
              { src: '/assets/resume/page-2.png?v=2', label: 'Page 2 of 2' },
            ].map((page) => (
              <figure key={page.src} className="m-0 flex flex-col gap-2">
                <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-white shadow-md">
                  <img
                    src={page.src}
                    alt={`Gem Akinbo Resume, ${page.label}`}
                    className="block h-auto w-full select-none"
                    loading="eager"
                  />
                </div>
                <figcaption className="text-right font-mono text-[11px] tabular-nums text-[var(--subtle)]">
                  {page.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
