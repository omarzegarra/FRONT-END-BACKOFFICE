import { GlobeInternetIcon, LinkIcon } from "@global/icons";

interface IButtonLinkExtranetProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  name: string;
}

export const ButtonLinkExtranet = ({
  name,
  ...props
}: IButtonLinkExtranetProps) => {
  return (
    <button
      {...props}
      className="text-blue-200 border border-blue-200 bg-transparent rounded-lg px-4 py-2 flex items-center gap-x-2 text-xs disabled:text-gray-50 disabled:border-gray-50 disabled:cursor-not-allowed"
    >
      <LinkIcon className="w-4 h-4 shrink-0 text-blue-200 disabled:text-gray-50" />
      {/* <span>{name}</span> */}
    </button>
  );
};
