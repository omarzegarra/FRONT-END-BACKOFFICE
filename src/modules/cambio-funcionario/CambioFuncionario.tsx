"use client";

import { FilterCambioFuncionario } from "./components/FilterCambioFuncionario/FilterCambioFuncionario";
import { TableCambioFuncionario } from "./components/TableCambioFuncionario/TableCambioFuncionario";
import { ModalCambioFuncionario } from "./components/ModalCambioFuncionario/ModalCambioFuncionario";
import {
  CambioFuncionarioProvider,
  useCambioFuncionario,
} from "./provider/CambioFuncionarioProvider";

const CambioFuncionarioContainer = () => {
  const { isModalOpen } = useCambioFuncionario();

  return (
    <>
      {isModalOpen && <ModalCambioFuncionario />}
      <FilterCambioFuncionario />
      <TableCambioFuncionario />
    </>
  );
};

export const CambioFuncionario = () => {
  return (
    <CambioFuncionarioProvider>
      <CambioFuncionarioContainer />
    </CambioFuncionarioProvider>
  );
};
