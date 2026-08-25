import { CheckBadge, ChevronIcon } from "./Badges";
import { CheckboxRedIcon } from "@global/icons";

interface AccordionHeaderProps {
  title: string;
  expanded?: boolean;
  hasConflict?: boolean;
  onClick?: () => void;
}

export const AccordionHeader = ({
  title,
  expanded = false,
  hasConflict = false,
  onClick,
}: AccordionHeaderProps) => (
  <button
    className="flex min-h-14 w-full items-center justify-between gap-3 rounded-lg bg-[#E6F0FF] px-3 py-3 text-left text-blue-400 sm:px-5"
    onClick={onClick}
    type="button"
  >
    <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
      <ChevronIcon direction={expanded ? "up" : "down"} />
      <span className="min-w-0 break-words text-sm font-medium leading-snug sm:text-lg">
        {title}
      </span>
    </div>
    {hasConflict ? <CheckboxRedIcon /> : <CheckBadge />}
  </button>
);
