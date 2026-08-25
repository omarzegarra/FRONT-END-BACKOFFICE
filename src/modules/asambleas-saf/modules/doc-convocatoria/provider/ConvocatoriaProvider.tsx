import { createContext, useContext, useState } from "react";
import { IPaginationParams } from "../../setup-admin/interface/setup-asamblea.interface";
import { IDocConvocatoriaReq, IGestionConvFilterReq, IGestionConvocatoriaResp } from "../interface/convocatoria.interface";
import { INITIAL_VALUES_PAGINATION } from "../../setup-admin/const";
import dayjs from "dayjs";
import { STATES_GESTION_DOCS } from "../const/doc-convocatoria.const";
import { IModals } from "@global/interface/modals.interface";
import { useModal } from "@global/hooks/useModal";
import { toast } from "react-toastify";
import { list } from "postcss";

interface ConvocatoriaContextType {
  listGestionConvTable: IGestionConvocatoriaResp[];
  setListGestionConvTable: (data: IGestionConvocatoriaResp[]) => void,
  urlSearchPagParams: IPaginationParams,
  setUrlSearchPagParams: (t: IPaginationParams) => void,
  gestionConvFiltersBody: IGestionConvFilterReq,
  setGestionConvFiltersBody: (t: IGestionConvFilterReq) => void,

  listSelectedConvConfig: IGestionConvocatoriaResp[],
  toggleSelectAllRows: (listConvConfig: IGestionConvocatoriaResp[]) => void;
  handleSelectConvocatoriaConf: (convConfig: IGestionConvocatoriaResp) => void;
  resetSelectedConvConfig: () => void;

  listSelectedPublicar: IGestionConvocatoriaResp[],
  toggleSelectPubAllRows: (listConvConfig: IGestionConvocatoriaResp[]) => void;
  handleSelectPublicar: (convConfig: IGestionConvocatoriaResp) => void;
  resetSelectedPublicar: () => void;

  listSelectedSend: IGestionConvocatoriaResp[],
  toggleSelectSendAllRows: (listConvConfig: IGestionConvocatoriaResp[]) => void;
  handleSelectSend: (convConfig: IGestionConvocatoriaResp) => void;
  resetSelectedSend: () => void;

  modalUploadDocConv: IModals;
  openModalUploadDocConv: (row: IDocConvocatoriaReq) => void;
  asambleaGestionConv: IDocConvocatoriaReq
}

const ConvocatoriaContext = createContext<ConvocatoriaContextType | null>(
  null,
);

export const GestionConvProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [listGestionConvTable, setListGestionConvTable] = useState<IGestionConvocatoriaResp[]>([]);
  const [urlSearchPagParams, setUrlSearchPagParamsRaw] = useState<IPaginationParams>(INITIAL_VALUES_PAGINATION);
  const [gestionConvFiltersBody, setGestionConvFiltersBody] = useState<IGestionConvFilterReq>(
    { anio: String(dayjs().year()), codFondo: null, fase: 'Convocatoria', fecAvisoConv: '' });

  const [listSelectedConvConfig, setListSelectedConvConfig] = useState<IGestionConvocatoriaResp[]>([]);
  const [listSelectedPublicar, setListSelectedPublicar] = useState<IGestionConvocatoriaResp[]>([]);
  const [listSelectedSend, setListSelectedSend] = useState<IGestionConvocatoriaResp[]>([]);

  const modalUploadDocConv = useModal();
  const [asambleaGestionConv, setAsambleaGestionConv] = useState<IDocConvocatoriaReq>(null);

  const openModalUploadDocConv = (row: IDocConvocatoriaReq) => {
    setAsambleaGestionConv(row);
    modalUploadDocConv.openModal();
  }

  const closeModalUploadDocConv = () => {
    setAsambleaGestionConv(null);
    modalUploadDocConv.closeModal()
  }

  const setUrlSearchPagParams = (newData: Partial<IPaginationParams>) => {
    setUrlSearchPagParamsRaw(prev => ({ ...prev, ...newData }));
  };

  //masivo generacion
  const handleSelectConvocatoriaConf = (convConfig: IGestionConvocatoriaResp) => {
    const isFindConfig = listSelectedConvConfig.some(
      (cust) => JSON.stringify(cust) === JSON.stringify(convConfig)
    );

    setListSelectedConvConfig((prev) =>
      isFindConfig
        ? prev.filter((item) =>
          !(item.anio === convConfig.anio && item.codFon === convConfig.codFon)
        )
        : [...(prev || []), convConfig]
    );

  };

  const toggleSelectAllRows = (listConvConfig: IGestionConvocatoriaResp[]) => {

    if (listSelectedConvConfig.length > 0) {
      setListSelectedConvConfig([]);

    } else {
      const convConfigAprov = [...listConvConfig]
        .filter(item =>
          (item.estado !== STATES_GESTION_DOCS.COMUNICADO && item.agendaClosed === 'S')
        )

      setListSelectedConvConfig(convConfigAprov);
    }
  }

  const resetSelectedConvConfig = () => {
    setListSelectedConvConfig([]);
  };

  //masivo publicacion
  const handleSelectPublicar = (convConfig: IGestionConvocatoriaResp) => {

    const isFindConfig = listSelectedPublicar.some(
      (cust) => JSON.stringify(cust) === JSON.stringify(convConfig)
    );

    setListSelectedPublicar((prev) =>
      isFindConfig
        ? prev.filter((item) =>
          !(item.anio === convConfig.anio && item.codFon === convConfig.codFon)
        )
        : [...(prev || []), convConfig]
    );

  };

  const toggleSelectPubAllRows = (listConvConfig: IGestionConvocatoriaResp[]) => {
    if (listSelectedPublicar.length > 0) {
      setListSelectedPublicar([]);

    } else {
      const convConfigAprov = [...listConvConfig]
        .filter(item =>
          (item.estado !== STATES_GESTION_DOCS.COMUNICADO && item.estado !== STATES_GESTION_DOCS.PENDIENTE && item.agendaClosed === 'S')
        )

      setListSelectedPublicar(convConfigAprov);
    }
  }

  const resetSelectedPublicar = () => {
    setListSelectedPublicar([]);
  };

  //masivo envio email
  const handleSelectSend = (convConfig: IGestionConvocatoriaResp) => {

    if (listSelectedSend.length === 20) {
      toast.warning("Puede seleccionar un limite máximo de 20 registros.")
    } else {
      const isFindConfig = listSelectedSend.some(
        (cust) => JSON.stringify(cust) === JSON.stringify(convConfig)
      );

      setListSelectedSend((prev) =>
        isFindConfig
          ? prev.filter((item) =>
            !(item.anio === convConfig.anio && item.codFon === convConfig.codFon)
          )
          : [...(prev || []), convConfig]
      );
    }

  };

  const toggleSelectSendAllRows = (listConvConfig: IGestionConvocatoriaResp[]) => {
    if (listSelectedSend.length > 0) {
      setListSelectedSend([]);

    } else {
      const convConfigAprov = [...listConvConfig]
        .filter(item =>
          (item.estado === STATES_GESTION_DOCS.PUBLICADO && item.agendaClosed === 'S')
        )

      if (convConfigAprov.length > 20) {
          toast.warning("El limite máximo por envío masivo es de 20 registros.")
          
          setListSelectedSend(convConfigAprov.slice(0, 20));
      } else {
          setListSelectedSend(convConfigAprov);
      }

    }
  }

  const resetSelectedSend = () => {
    setListSelectedSend([]);
  };

  return (
    <ConvocatoriaContext.Provider
      value={{
        listGestionConvTable,
        setListGestionConvTable,
        urlSearchPagParams,
        setUrlSearchPagParams,
        gestionConvFiltersBody,
        setGestionConvFiltersBody,
        listSelectedConvConfig,
        toggleSelectAllRows,
        handleSelectConvocatoriaConf,
        resetSelectedConvConfig,
        modalUploadDocConv: {
          ...modalUploadDocConv,
          closeModal: closeModalUploadDocConv
        },
        openModalUploadDocConv,
        asambleaGestionConv,

        listSelectedPublicar,
        toggleSelectPubAllRows,
        handleSelectPublicar,
        resetSelectedPublicar,

        listSelectedSend,
        toggleSelectSendAllRows,
        handleSelectSend,
        resetSelectedSend,
      }}
    >
      {children}
    </ConvocatoriaContext.Provider>
  )
}

export const useConvocatoriaContext = (): ConvocatoriaContextType => {
  const context = useContext(ConvocatoriaContext);

  if (!context) {
    throw new Error(
      'useRegisterApplication must be used within a RegisterOrdersProvider',
    );
  }
  return context;
}