interface Props {
  title: string;
  codeStatus?: string;
  textStyles: Record<string, string>;
  bgStyles: Record<string, string>;
  width?: number | string
}

export const LabelStatus = ({
  title,
  codeStatus,
  width = 150,
  textStyles,
  bgStyles
}: Props) => {
  return (
    <div
      className={`flex items-center justify-center py-2.5 px-3 rounded-[5px] font-medium text-sm`}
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
