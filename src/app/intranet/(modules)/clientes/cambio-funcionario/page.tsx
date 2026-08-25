import { CambioFuncionario } from "modules/cambio-funcionario/CambioFuncionario";
import { Suspense } from "react";

export default function CambioFuncionarioPage() {
  return (
    <Suspense>
      <CambioFuncionario />
    </Suspense>
  );
}
