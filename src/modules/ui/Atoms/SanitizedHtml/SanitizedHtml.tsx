"use client";

import { sanitizeHtml, sanitizeSvg } from "@global/utils/sanitizeHtml.util";

// Único punto del proyecto autorizado a usar dangerouslySetInnerHTML:
// todo el contenido pasa antes por DOMPurify (sanitizeHtml / sanitizeSvg).

interface SanitizedHtmlProps {
  html?: string | null;
  className?: string;
}

interface SanitizedSvgProps {
  svg?: string | null;
  className?: string;
}

// Seguro: el HTML pasa por DOMPurify.sanitize() en sanitizeHtml.
// nosemgrep
export const SanitizedHtml = ({ html, className }: SanitizedHtmlProps) => ( // nosemgrep
  <span className={className} dangerouslySetInnerHTML={{ __html: sanitizeHtml(html) }} /> // nosemgrep
);

// Seguro: el SVG pasa por DOMPurify.sanitize() con perfil svg en sanitizeSvg.
// nosemgrep
export const SanitizedSvg = ({ svg, className }: SanitizedSvgProps) => ( // nosemgrep
  <div className={className} dangerouslySetInnerHTML={{ __html: sanitizeSvg(svg) }} /> // nosemgrep
);
