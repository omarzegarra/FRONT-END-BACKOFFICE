import { createContext, useContext, useState } from "react";
import { IAsambleaRegFiltersReq, IRegistrantesAsamResp } from "../interface/asistentes.interface";
import { IPaginationParams } from "../../setup-admin/interface/setup-asamblea.interface";
import { INITIAL_VALUES_PAGINATION } from "../../setup-admin/const";
import { LIMIT_ELEMENTS_LOTE_MAILING, LIMIT_ELEMENTS_LOTE_WEBINAR } from "../const/asistentes.const";
import { toast } from "react-toastify";

interface AsambleaRegistrantesContextType {
  listRegistrantesTable: IRegistrantesAsamResp[];
  setListRegistrantesTable: (data: IRegistrantesAsamResp[]) => void,
  urlSearchPagParams: IPaginationParams,
  setUrlSearchPagParams: (t: IPaginationParams) => void,
  registrantesFiltersBody: IAsambleaRegFiltersReq,
  setRegistranteFiltersBody: (t: IAsambleaRegFiltersReq) => void,

  listRegistrantesSelected: IRegistrantesAsamResp[],
  toggleSelectAllRows: (listRegistrante: IRegistrantesAsamResp[]) => void,
  handleSelectRegistrante: (registrante: IRegistrantesAsamResp) => void,
  resetSelectedRegistrante: () => void,

  listRegEnvioSelected: IRegistrantesAsamResp[],
  toggleSelectEnvioAllRows: (listRegistrante: IRegistrantesAsamResp[]) => void,
  handleSelectRegEnvio: (registrante: IRegistrantesAsamResp) => void,
  resetSelectedRegEnvio: () => void
}

const AsambleaRegistrantesContext = createContext<AsambleaRegistrantesContextType | null>(
  null,
);

export const AsambleaRegistrantesProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {

  const [listRegistrantesTable, setListRegistrantesTable] = useState<IRegistrantesAsamResp[]>([]);
  const [registrantesFiltersBody, setRegistranteFiltersBody] = useState<IAsambleaRegFiltersReq>();
  const [listRegistrantesSelected, setListRegistrantesSelected] = useState<IRegistrantesAsamResp[]>([]);
  const [listRegEnvioSelected, setListRegEnvioSelected] = useState<IRegistrantesAsamResp[]>([]);
  const [urlSearchPagParams, setUrlSearchPagParamsRaw] = useState<IPaginationParams>(INITIAL_VALUES_PAGINATION);

  const setUrlSearchPagParams = (newData: Partial<IPaginationParams>) => {
    setUrlSearchPagParamsRaw(prev => ({ ...prev, ...newData }));
  };

  const handleSelectRegistrante = (registrante: IRegistrantesAsamResp) => {

    const isFindRegistrante = listRegistrantesSelected.some(
      (asis) => JSON.stringify(asis) === JSON.stringify(registrante)
    );

    if (listRegistrantesSelected.length > LIMIT_ELEMENTS_LOTE_WEBINAR - 1) {

      if (!isFindRegistrante) {
        toast.warning("Puede seleccionar un limite máximo de " + LIMIT_ELEMENTS_LOTE_WEBINAR + " registros.")

      } else {
        setListRegistrantesSelected((prev) =>
          isFindRegistrante
            ? prev.filter((item) =>
              !(item.registrantId === registrante.registrantId)
            )
            : [...(prev || []), registrante]
        );
      }

    } else {

      setListRegistrantesSelected((prev) =>
        isFindRegistrante
          ? prev.filter((item) =>
            !(item.registrantId === registrante.registrantId)
          )
          : [...(prev || []), registrante]
      );

    }
  };

  const toggleSelectAllRows = (listRegistrante: IRegistrantesAsamResp[]) => {

    if (listRegistrantesSelected.length > 0) {
      setListRegistrantesSelected([]);
    } else {
      const listRegistranteAprov = [...listRegistrante]
        .filter(asis =>
          (asis.zoomUrl === null || asis.zoomUrl === "")
        );

      if (listRegistranteAprov.length > LIMIT_ELEMENTS_LOTE_WEBINAR) {
        toast.warning("El limite máximo por envío masivo es de " + LIMIT_ELEMENTS_LOTE_WEBINAR + " registros.")

        setListRegistrantesSelected(listRegistranteAprov.slice(0, LIMIT_ELEMENTS_LOTE_WEBINAR));
      } else {
        setListRegistrantesSelected(listRegistranteAprov);
      }
    }
  }

  const resetSelectedRegistrante = () => {
    setListRegistrantesSelected([]);
  };

  const handleSelectRegEnvio = (registrante: IRegistrantesAsamResp) => {

    const isFindRegistToSend = listRegEnvioSelected.some(
      (asis) => JSON.stringify(asis) === JSON.stringify(registrante)
    );

    if (listRegEnvioSelected.length > LIMIT_ELEMENTS_LOTE_MAILING - 1) {

      if (!isFindRegistToSend) {
        toast.warning("Puede seleccionar un limite máximo de " + LIMIT_ELEMENTS_LOTE_MAILING + " registros.")

      } else {
        setListRegEnvioSelected((prev) =>
          isFindRegistToSend
            ? prev.filter((item) =>
              !(item.registrantId === registrante.registrantId)
            )
            : [...(prev || []), registrante]
        );
      }

    } else {

      setListRegEnvioSelected((prev) =>
        isFindRegistToSend
          ? prev.filter((item) =>
            !(item.registrantId === registrante.registrantId)
          )
          : [...(prev || []), registrante]
      );
    }


  };

  const toggleSelectEnvioAllRows = (listRegistrante: IRegistrantesAsamResp[]) => {
    if (listRegEnvioSelected.length > 0) {
      setListRegEnvioSelected([]);
    } else {

      const listRegistToSendAprov = [...listRegistrante]
        .filter(asis =>
          (asis.zoomUrl !== null && asis.zoomUrl !== "")
        );

      if (listRegistToSendAprov.length > LIMIT_ELEMENTS_LOTE_MAILING) {
        toast.warning("El limite máximo por envío masivo es de " + LIMIT_ELEMENTS_LOTE_MAILING + " registros.")

        setListRegEnvioSelected(listRegistToSendAprov.slice(0, LIMIT_ELEMENTS_LOTE_MAILING));
      } else {
        setListRegEnvioSelected(listRegistToSendAprov);
      }

    }
  }

  const resetSelectedRegEnvio = () => {
    setListRegEnvioSelected([]);
  };

  return (
    <AsambleaRegistrantesContext.Provider
      value={{
        listRegistrantesTable,
        setListRegistrantesTable,
        urlSearchPagParams,
        setUrlSearchPagParams,
        registrantesFiltersBody,
        setRegistranteFiltersBody,
        listRegistrantesSelected,
        toggleSelectAllRows,
        handleSelectRegistrante,
        resetSelectedRegistrante,
        listRegEnvioSelected,
        toggleSelectEnvioAllRows,
        handleSelectRegEnvio,
        resetSelectedRegEnvio
      }}
    >
      {children}
    </AsambleaRegistrantesContext.Provider>
  )
}

export const useAsambleaRegistrantesContext = (): AsambleaRegistrantesContextType => {
  const context = useContext(AsambleaRegistrantesContext);

  if (!context) {
    throw new Error(
      'useRegisterApplication must be used within a RegisterOrdersProvider',
    );
  }
  return context;
}