export const CheckBadge = () => (
  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#20B866] text-sm font-bold text-white">
    &#10003;
  </span>
);

export const SquareCheckBadge = () => (
  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded bg-[#20B866] text-sm font-bold text-white">
    &#10003;
  </span>
);

export const SquareConflictBadge = () => (
  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded bg-[#EC0000] text-sm font-bold text-white">
    x
  </span>
);

export const ChevronIcon = ({ direction }: { direction: "up" | "down" }) => (
  <span
    className={`h-3 w-3 border-b-2 border-r-2 border-blue-400 ${
      direction === "up" ? "rotate-[225deg]" : "rotate-45"
    }`}
  />
);

export const PersonIcon = () => (
  <span className="relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F5F7FC]">
    <span className="absolute top-[9px] h-2.5 w-2.5 rounded-full border border-blue-400" />
    <span className="absolute bottom-[8px] h-3 w-4 rounded-t-full border border-blue-400 border-b-0" />
  </span>
);
