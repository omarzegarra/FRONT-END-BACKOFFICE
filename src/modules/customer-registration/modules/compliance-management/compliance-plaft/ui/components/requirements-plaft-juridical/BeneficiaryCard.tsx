import { useState } from "react";
import { ChevronIcon, PersonIcon } from "./Badges";
import { RequirementBlock } from "./RequirementBlock";
import { BeneficiaryRequirement } from "./types";

export const BeneficiaryCard = ({
  title,
  expanded = false,
  hasConflict = false,
  identitySection,
  sections,
}: BeneficiaryRequirement) => {
  const [isExpanded, setIsExpanded] = useState(expanded);

  return (
    <article className="overflow-hidden rounded-2xl border border-[#DCE3F1] bg-white">
      <button
        className="flex min-h-16 w-full items-center justify-between gap-3 px-3 py-3 text-left text-blue-400 sm:px-4"
        onClick={() => setIsExpanded((current) => !current)}
        type="button"
      >
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <PersonIcon />
          <h3 className="min-w-0 break-words text-sm font-medium leading-snug sm:text-lg">
            {title}
          </h3>
        </div>
        <ChevronIcon direction={isExpanded ? "up" : "down"} />
      </button>

      {isExpanded && (
        <div className="space-y-8 border-t border-[#DCE3F1] px-4 pb-5 pt-6">
          <RequirementBlock {...identitySection} />
          {sections.map((section) => (
            <RequirementBlock key={`${title}-${section.title}`} {...section} />
          ))}
        </div>
      )}
    </article>
  );
};
