import { ArhivosIntermediacionLayout } from "modules/conciliations-saf/interm-file-process/layout/ArhivosIntermediacionLayout";
import { Suspense } from "react";

export default function ArchivosIntermediacionPage() {
  return (
    <Suspense>
      <ArhivosIntermediacionLayout />
    </Suspense>
  );
}
