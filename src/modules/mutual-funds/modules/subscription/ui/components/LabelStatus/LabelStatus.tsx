import { INVESTMENT_STATUS_BG_STYLES, INVESTMENT_STATUS_BORDER_STYLES, INVESTMENT_STATUS_TEXT_STYLES } from "modules/mutual-funds/const";

interface Props {
  title: string;
  codeStatus?: string;
}

export const LabelStatus = ({title, codeStatus} : Props) => {
   return (
      <div
        className={`py-2.5 px-3 rounded-[5px] font-medium text-sm w-[150px] mx-auto`}
        style={{
            color: INVESTMENT_STATUS_TEXT_STYLES[codeStatus],
            backgroundColor: INVESTMENT_STATUS_BG_STYLES[codeStatus],
            border: INVESTMENT_STATUS_BORDER_STYLES[codeStatus]
                ? `1px solid ${INVESTMENT_STATUS_BORDER_STYLES[codeStatus]}`
                : undefined,
        }}
      >
        {title}
      </div>
    )
}
