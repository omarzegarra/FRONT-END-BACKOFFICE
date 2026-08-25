import * as React from "react";

type Props = React.SVGProps<SVGSVGElement> & { className?: string };

export default function UploadIcon({ className, ...rest }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...rest}
    >
      <path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
      <path d="M12 12V4" />
      <path d="m8 8 4-4 4 4" />
    </svg>
  );
}