import * as React from "react";

export const GlobeInternetIcon = (props: React.SVGProps<SVGSVGElement>) => {
  const { className = "w-4 h-4", ...rest } = props;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
      {...rest}
    >
      <title>Ir a extranet</title>
      <defs>
        <linearGradient id="exG" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#4F46E5" />
          <stop offset="1" stopColor="#06B6D4" />
        </linearGradient>
        <filter id="soft" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="1" stdDeviation="1" floodColor="#000" floodOpacity="0.12"/>
        </filter>
      </defs>

      {/* Globo (relleno con degradado) */}
      <circle cx="10" cy="12" r="6" fill="url(#exG)" />

      {/* Líneas de lat/long sutiles */}
      <path d="M4 12h12" stroke="rgba(255,255,255,0.95)" strokeWidth="1" strokeLinecap="round" />
      <path d="M10 6c1.8 1.8 1.8 8 0 9.8" stroke="rgba(255,255,255,0.9)" strokeWidth="1" strokeLinecap="round" />
      <path d="M6.2 8.5c1.2-.9 5.6-1.1 6.8 0" stroke="rgba(255,255,255,0.85)" strokeWidth="0.9" strokeLinecap="round" />

      {/* Pequeñas 'masas' de continente (decorativo) */}
      <path d="M8.3 11.5c.8-.6 1.8-.6 2.4-.1" stroke="rgba(255,255,255,0.95)" strokeWidth="0.9" strokeLinecap="round" />

      {/* Burbuja de salida (corner badge) con sombra suave */}
      <g filter="url(#soft)">
        <circle cx="18" cy="6" r="3.2" fill="#ffffff" />
      </g>

      {/* Flecha saliendo (dentro de la burbuja), usa degradado para contraste */}
      <path
        d="M16.8 7.8 L19.2 5.4 M19.2 5.4 H17.0"
        stroke="url(#exG)"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
