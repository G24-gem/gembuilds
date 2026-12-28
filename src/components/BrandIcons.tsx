import React from 'react';
import {
  siExpress,
  siGit,
  siGithub,
  siJavascript,
  siNodedotjs,
  siPostgresql,
  siReact,
  siSupabase,
  siTypescript,
  siWhatsapp,
  siX,
} from 'simple-icons';
import { AudioWaveform, Database, FileText, Mail } from 'lucide-react';
import type { StackLogoId } from '../data/portfolio';

interface IconProps {
  className?: string;
  size?: number;
  monochrome?: boolean;
  decorative?: boolean;
}

function SimpleIconSvg({
  path,
  title,
  color,
  size = 20,
  className = '',
  decorative = false,
}: {
  path: string;
  title: string;
  color?: string;
  size?: number;
  className?: string;
  decorative?: boolean;
}) {
  return (
    <svg
      role={decorative ? undefined : 'img'}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-label={decorative ? undefined : title}
      aria-hidden={decorative || undefined}
      fill={color || 'currentColor'}
      className={className}
    >
      {!decorative && <title>{title}</title>}
      <path d={path} />
    </svg>
  );
}

/**
 * Renders the authentic official logo for each tech stack item.
 * Express adapts cleanly to theme ink because its official brand mark is pure black.
 */
export function StackLogo({
  id,
  size = 22,
  className = '',
}: {
  id: StackLogoId;
  size?: number;
  className?: string;
}) {
  switch (id) {
    case 'javascript':
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center rounded-[4px] bg-[#1A1A18] overflow-hidden ${className}`}
          style={{ width: size, height: size }}
        >
          <SimpleIconSvg
            path={siJavascript.path}
            title="JavaScript"
            color={`#${siJavascript.hex}`}
            size={size}
          />
        </span>
      );
    case 'typescript':
      return (
        <SimpleIconSvg
          path={siTypescript.path}
          title="TypeScript"
          color={`#${siTypescript.hex}`}
          size={size}
          className={`shrink-0 ${className}`}
        />
      );
    case 'nodejs':
      return (
        <SimpleIconSvg
          path={siNodedotjs.path}
          title="Node.js"
          color={`#${siNodedotjs.hex}`}
          size={size}
          className={`shrink-0 ${className}`}
        />
      );
    case 'express':
      return (
        <SimpleIconSvg
          path={siExpress.path}
          title="Express"
          color="var(--ink)"
          size={size}
          className={`shrink-0 ${className}`}
        />
      );
    case 'postgresql':
      return (
        <SimpleIconSvg
          path={siPostgresql.path}
          title="PostgreSQL"
          color={`#${siPostgresql.hex}`}
          size={size}
          className={`shrink-0 ${className}`}
        />
      );
    case 'supabase':
      return (
        <SimpleIconSvg
          path={siSupabase.path}
          title="Supabase"
          color={`#${siSupabase.hex}`}
          size={size}
          className={`shrink-0 ${className}`}
        />
      );
    case 'react':
      return (
        <SimpleIconSvg
          path={siReact.path}
          title="React"
          color={`#${siReact.hex}`}
          size={size}
          className={`shrink-0 ${className}`}
        />
      );
    case 'git':
      return (
        <SimpleIconSvg
          path={siGit.path}
          title="Git"
          color={`#${siGit.hex}`}
          size={size}
          className={`shrink-0 ${className}`}
        />
      );
    case 'sql':
      return (
        <Database
          size={size}
          strokeWidth={1.85}
          aria-label="SQL"
          className={`shrink-0 text-[#4A8FE7] ${className}`}
        />
      );
  }
}

export function LinkedInIcon({
  size = 15,
  className = '',
  monochrome = false,
  decorative = false,
}: IconProps) {
  return (
    <svg
      role={decorative ? undefined : 'img'}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-label={decorative ? undefined : 'LinkedIn'}
      aria-hidden={decorative || undefined}
      fill={monochrome ? 'currentColor' : '#0A66C2'}
      className={className}
    >
      {!decorative && <title>LinkedIn</title>}
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function GitHubIcon({ size = 15, className = '', decorative = false }: IconProps) {
  return (
    <SimpleIconSvg
      path={siGithub.path}
      title="GitHub"
      color="currentColor"
      size={size}
      className={className}
      decorative={decorative}
    />
  );
}

export function XIcon({ size = 14, className = '', decorative = false }: IconProps) {
  return (
    <SimpleIconSvg
      path={siX.path}
      title="X"
      color="currentColor"
      size={size}
      className={className}
      decorative={decorative}
    />
  );
}

export function WhatsAppIcon({ size = 15, className = '', decorative = false }: IconProps) {
  return (
    <SimpleIconSvg
      path={siWhatsapp.path}
      title="WhatsApp"
      color="currentColor"
      size={size}
      className={className}
      decorative={decorative}
    />
  );
}

export function SocialIcon({
  name,
  size = 15,
  className = '',
}: {
  name: 'github' | 'linkedin' | 'x' | 'resume' | 'email' | 'audio' | 'whatsapp';
  size?: number;
  className?: string;
}) {
  switch (name) {
    case 'github':
      return <GitHubIcon size={size} className={className} decorative />;
    case 'linkedin':
      return <LinkedInIcon size={size} monochrome className={className} decorative />;
    case 'x':
      return <XIcon size={Math.max(12, size - 1)} className={className} decorative />;
    case 'whatsapp':
      return <WhatsAppIcon size={size} className={className} decorative />;
    case 'resume':
      return <FileText size={size} strokeWidth={1.75} aria-hidden="true" className={className} />;
    case 'email':
      return <Mail size={size} strokeWidth={1.75} aria-hidden="true" className={className} />;
    case 'audio':
      return <AudioWaveform size={size} strokeWidth={1.75} aria-hidden="true" className={className} />;
  }
}
