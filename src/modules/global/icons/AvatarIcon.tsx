import { SvgIcon, SvgIconProps } from "@mui/material";

export const AvatarIcon = (props:SvgIconProps) => {
  return (
    <SvgIcon
      viewBox="0 0 45 44"
      fill="none"
      {...props}
    >
      <rect x="0.5" width="44" height="44" rx="22" fill="#E8E9EF" />
      <path
        d="M31.0557 31.625V29.4861C31.0557 28.3516 30.605 27.2635 29.8028 26.4613C29.0005 25.659 27.9125 25.2083 26.7779 25.2083H18.2224C17.0878 25.2083 15.9998 25.659 15.1975 26.4613C14.3953 27.2635 13.9446 28.3516 13.9446 29.4861V31.625M26.7779 16.6528C26.7779 19.0153 24.8627 20.9306 22.5001 20.9306C20.1376 20.9306 18.2224 19.0153 18.2224 16.6528C18.2224 14.2902 20.1376 12.375 22.5001 12.375C24.8627 12.375 26.7779 14.2902 26.7779 16.6528Z"
        stroke="#0A3D8D"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </SvgIcon>
  );
};

