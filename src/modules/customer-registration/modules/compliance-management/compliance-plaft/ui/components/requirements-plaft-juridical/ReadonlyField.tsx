import { CalendarIcon } from "@global/icons/CalendarIcon";
import { RequirementField } from "./types";

export const ReadonlyField = ({
  label,
  value,
  colSpan = "",
  hasCalendar,
  coincidence = false,
}: RequirementField) => {
  const links = Array.isArray(value) ? value.filter(Boolean) : [];
  const hasLinks = links.length > 0;

  return (
    <label className={`min-w-0 ${colSpan}`}>
      <span className="mb-1.5 block text-xs font-medium text-blue-400">
        {label}
      </span>
      {hasLinks ? (
        <span
          className={`relative flex min-h-12 w-full items-center rounded-md border bg-white ${
            coincidence ? "border-red-100 text-red-100" : "border-[#757677] text-blue-400"
          }`}
        >
          <select
            className="h-12 w-full cursor-pointer appearance-none rounded-md bg-white px-4 pr-10 text-sm font-normal outline-none"
            defaultValue=""
            onChange={(event) => {
              const selectedUrl = event.target.value;

              if (!selectedUrl) return;

              window.open(selectedUrl, "_blank", "noopener,noreferrer");
              event.currentTarget.value = "";
            }}
          >
            <option disabled value="">
              Seleccionar enlace
            </option>
            {links.map((link, index) => (
              <option
                key={`${link}-${index}`}
                value={link}
              >
                {`Enlace ${index + 1} - ${
                  link.length > 48 ? `${link.substring(0, 48)}...` : link
                }`}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-3 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rotate-45 border-b-2 border-r-2 border-current" />
        </span>
      ) : (
        <span
          className={`flex max-h-[70px] min-h-12 w-full items-center justify-between gap-3 overflow-y-auto rounded-md border bg-white px-4 py-2.5 text-sm font-normal break-words ${
            coincidence ? "border-red-100 text-red-100" : "border-[#757677] text-blue-400"
          }`}
        >
          <span className="min-w-0 break-words">
            {Array.isArray(value) ? "-" : value}
          </span>
          {hasCalendar && <CalendarIcon sx={{ width: 18, height: 18 }} />}
        </span>
      )}
    </label>
  );
};
