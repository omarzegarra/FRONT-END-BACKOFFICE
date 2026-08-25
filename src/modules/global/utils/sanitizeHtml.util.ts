import DOMPurify from "dompurify";

export const sanitizeHtml = (html?: string | null): string =>
  DOMPurify.sanitize(html ?? "");

export const sanitizeSvg = (svg?: string | null): string =>
  DOMPurify.sanitize(svg ?? "", {
    USE_PROFILES: { svg: true, svgFilters: true },
  });
