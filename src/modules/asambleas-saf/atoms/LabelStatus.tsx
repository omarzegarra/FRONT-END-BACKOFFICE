import { ASAMBLEA_STATUS_BG_STYLES, ASAMBLEA_STATUS_TEXT_STYLES } from "../const";

interface Props {
  title: string;
  codeStatus?: string;
  textStyles?: Record<string, string>;
  bgStyles?: Record<string, string>;
  width?: number | string
}

export const LabelStatus = ({
  title,
  codeStatus,
  width = 150,
  textStyles = ASAMBLEA_STATUS_TEXT_STYLES,
  bgStyles = ASAMBLEA_STATUS_BG_STYLES
}: Props) => {
  return (
    <div
      className={`py-2.5 px-3 rounded-[5px] font-medium text-sm mx-auto`}
      style={{
        width,
        color: codeStatus ? textStyles[codeStatus] : undefined,
        backgroundColor: codeStatus ? bgStyles[codeStatus] : undefined,
      }}
    >
      {title}
    </div>
  )
}
