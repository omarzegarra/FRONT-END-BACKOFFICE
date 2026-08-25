import { SvgIcon, SvgIconProps } from "@mui/material";

export const ExcelIcon = (props: SvgIconProps) => {
  return (
    <SvgIcon viewBox="0 0 24 24" {...props}>
      {/* Green document body */}
      <path d="M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2Z" fill="#217346" />
      {/* Folded corner */}
      <path d="M14 2V8H20L14 2Z" fill="#185C37" />
      {/* Spreadsheet grid lines */}
      <rect x="8" y="11" width="8" height="1" rx="0.5" fill="white" opacity="0.6" />
      <rect x="8" y="13.5" width="8" height="1" rx="0.5" fill="white" opacity="0.6" />
      <rect x="8" y="16" width="8" height="1" rx="0.5" fill="white" opacity="0.6" />
      <rect x="11.5" y="11" width="1" height="6" rx="0.5" fill="white" opacity="0.6" />
      {/* X letter */}
      <path d="M8.5 12L10 14.5L8.5 17H10L11 15.5L12 17H13.5L12 14.5L13.5 12H12L11 13.5L10 12H8.5Z" fill="white" />
    </SvgIcon>
  );
};
