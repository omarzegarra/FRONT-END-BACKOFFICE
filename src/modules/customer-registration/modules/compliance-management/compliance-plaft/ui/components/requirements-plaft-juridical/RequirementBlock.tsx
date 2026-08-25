import { SquareCheckBadge, SquareConflictBadge } from "./Badges";
import { ReadonlyField } from "./ReadonlyField";
import { RequirementSection } from "./types";

export const RequirementBlock = ({ title, fields, hasConflict }: RequirementSection) => (
  <section className="space-y-4">
    <div className="flex items-center gap-4">
      {hasConflict ? <SquareConflictBadge /> : <SquareCheckBadge />}
      <h3 className="text-lg font-medium text-blue-400">{title}</h3>
    </div>
    <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-3">
      {fields.map((field, index) => (
        <ReadonlyField key={`${title}-${field.label}-${index}`} {...field} />
      ))}
    </div>
  </section>
);
