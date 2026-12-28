import React from 'react';
import { ArrowUpRight } from 'lucide-react';

/**
 * Dual-arrow clipping glide micro-interaction for external/action links.
 */
export function CinematicArrow({
  size = 14,
  className = '',
}: {
  size?: number;
  className?: string;
}) {
  return (
    <span className={`cinematic-arrow-slot shrink-0 ${className}`} aria-hidden="true">
      <span className="cinematic-arrow-primary">
        <ArrowUpRight size={size} strokeWidth={1.8} />
      </span>
      <span className="cinematic-arrow-secondary">
        <ArrowUpRight size={size} strokeWidth={1.8} />
      </span>
    </span>
  );
}
