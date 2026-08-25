import { createContext, useContext, useState } from "react";
import { IAsistenciaPreviewFilterReq, IAsistenciaPreviewResp } from "../interface/asistencia-prev.interface";
import { IPaginationParams } from "../../setup-admin/interface/setup-asamblea.interface";
import { INITIAL_VALUES_PAGINATION } from "../../setup-admin/const";
import { toast } from "react-toastify";
import { LIMIT_ELEMENTS_LOTE_PREVIEW } from "../const/asistencia-preview.const";

interface AsistenciaPreviewContextType {
  listAsistenciaPrevTable: IAsistenciaPreviewResp[];
  setListAsistenciaPrevTable: (data: IAsistenciaPreviewResp[]) => void,
  urlSearchPagParams: IPaginationParams,
  setUrlSearchPagParams: (t: IPaginationParams) => void,
  asistenciaPrevFiltersBody: IAsistenciaPreviewFilterReq,
  setAsistenciaPrevFiltersBody: (t: IAsistenciaPreviewFilterReq) => void,
  listAsistentePrevSelected: IAsistenciaPreviewResp[],
  toggleSelectAllRows: (listAsistenciaPreview: IAsistenciaPreviewResp[]) => void,
  handleSelectAsistentePreview: (asistentePreview: IAsistenciaPreviewResp) => void,
  resetSelectedAsistentePreview: () => void
}

const AsistenciaPreviewContext = createContext<AsistenciaPreviewContextType | null>(
  null,
);

export const AsistenciaPreviewProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {

  const [listAsistenciaPrevTable, setListAsistenciaPrevTable] = useState<IAsistenciaPreviewResp[]>([]);
  const [asistenciaPrevFiltersBody, setAsistenciaPrevFiltersBody] = useState<IAsistenciaPreviewFilterReq>();
  const [listAsistentePrevSelected, setListAsistentePrevSelected] = useState<IAsistenciaPreviewResp[]>([]);
  const [urlSearchPagParams, setUrlSearchPagParamsRaw] = useState<IPaginationParams>(INITIAL_VALUES_PAGINATION);

  const setUrlSearchPagParams = (newData: Partial<IPaginationParams>) => {
    setUrlSearchPagParamsRaw(prev => ({ ...prev, ...newData }));
  };

  const handleSelectAsistentePreview = (asistentePreview: IAsistenciaPreviewResp) => {

    const isFindAsisPrev = listAsistentePrevSelected.some(
        (asis) => JSON.stringify(asis) === JSON.stringify(asistentePreview)
    );

    if (listAsistentePrevSelected.length > LIMIT_ELEMENTS_LOTE_PREVIEW - 1) {
      
      if (!isFindAsisPrev) {
        toast.warning("Puede seleccionar un limite máximo de " + LIMIT_ELEMENTS_LOTE_PREVIEW + " registros.")
      } else {
        setListAsistentePrevSelected((prev) =>
          isFindAsisPrev
            ? prev.filter((item) =>
              !(item.codSaf === asistentePreview.codSaf && item.prevRegNroDoc === asistentePreview.prevRegNroDoc)
            )
            : [...(prev || []), asistentePreview]
        );
      }

    } else {
      setListAsistentePrevSelected((prev) =>
          isFindAsisPrev
            ? prev.filter((item) =>
              !(item.codSaf === asistentePreview.codSaf && item.prevRegNroDoc === asistentePreview.prevRegNroDoc)
            )
            : [...(prev || []), asistentePreview]
        );

    }

  };

  const toggleSelectAllRows = (listAsisPrev: IAsistenciaPreviewResp[]) => {

    if (listAsistentePrevSelected.length > 0) {
      setListAsistentePrevSelected([]);
    } else {
      const listAsistentePreviewAprov = [...listAsisPrev]
        .filter(asis =>
          (asis.registrantId === null || asis.registrantId === "")
        );

      if (listAsistentePreviewAprov.length > LIMIT_ELEMENTS_LOTE_PREVIEW) {
        toast.warning("El limite máximo por envío masivo es de " + LIMIT_ELEMENTS_LOTE_PREVIEW + " registros.")

        setListAsistentePrevSelected(listAsistentePreviewAprov.slice(0, LIMIT_ELEMENTS_LOTE_PREVIEW));
      } else {
        setListAsistentePrevSelected(listAsistentePreviewAprov);
      }

    }
  }

  const resetSelectedAsistentePreview = () => {
    setListAsistentePrevSelected([]);
  };

  return (
    <AsistenciaPreviewContext.Provider
      value={{
        listAsistenciaPrevTable,
        setListAsistenciaPrevTable,
        urlSearchPagParams,
        setUrlSearchPagParams,
        asistenciaPrevFiltersBody,
        setAsistenciaPrevFiltersBody,
        listAsistentePrevSelected,
        handleSelectAsistentePreview,
        toggleSelectAllRows,
        resetSelectedAsistentePreview
      }}
    >
      {children}
    </AsistenciaPreviewContext.Provider>
  )
}

export const useAsistenciaPreviewContext = (): AsistenciaPreviewContextType => {
  const context = useContext(AsistenciaPreviewContext);

  if (!context) {
    throw new Error(
      'useRegisterApplication must be used within a RegisterOrdersProvider',
    );
  }
  return context;
}