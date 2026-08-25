import { createContext, useContext, useState } from "react";
import { IPaginationParams } from "../../setup-admin/interface/setup-asamblea.interface";
import { IGenCartaPoderResp, IGenCPoderFiltersReq } from "../interface/generador-cp.interface";
import { INITIAL_VALUES_PAGINATION } from "../../setup-admin/const";
import { INITIAL_VALUES_GENFILTERS_CP, STATES_CARTAPODER, TIPO_FIRMA } from "../const/generador-cp";
import { formatGenCartaPoderReqSchema } from "../adapter/generador-cp.adapter";
import { IModals } from "@global/interface/modals.interface";
import { useModal } from "@global/hooks/useModal";
import { useAuthStore } from "@global/store/auth/useAuthStore";

interface GenCartaPoderContextType {
  listCPoderTable: IGenCartaPoderResp[];
  setListCPoderTable: (data: IGenCartaPoderResp[]) => void,
  urlSearchPagParams: IPaginationParams,
  setUrlSearchPagParams: (t: IPaginationParams) => void,
  generadorCPFiltersBody: IGenCPoderFiltersReq,
  setGeneradorCPFiltersBody: (t: IGenCPoderFiltersReq) => void,
  listCartasPoder: IGenCartaPoderResp[],
  toggleSelectAllRows: (cartasP: IGenCartaPoderResp[]) => void;
  handleSelectCartasPoder: (cartaPoder: IGenCartaPoderResp) => void;
  resetSelectedCartasPoder: () => void;
  listSelectedCPFirma: IGenCartaPoderResp[],
  toggleSelectFirmaAllRows: (cartasP: IGenCartaPoderResp[]) => void;
  handleSelectCPFirma: (cartaPoder: IGenCartaPoderResp) => void;
  resetSelectedCPFirma: () => void;
  modalUploadSignedCP: IModals;
  openModalUploadSignedCP: (row: IGenCartaPoderResp) => void;
  clienteCartaPoder: IGenCartaPoderResp;
  modalGeneratedCPoder: IModals;
  openModalGeneratedCPoder: (fileName: String) => void;
  fileNameModal: String 
}

const GeneradorCPContext = createContext<GenCartaPoderContextType | null>(
  null,
);

export const GenCartaPoderProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  
  const [listCPoderTable, setListCPoderTable] = useState<IGenCartaPoderResp[]>([]);
  const [urlSearchPagParams, setUrlSearchPagParamsRaw] = useState<IPaginationParams>(INITIAL_VALUES_PAGINATION);
  const [generadorCPFiltersBody, setGeneradorCPFiltersBody] = useState<IGenCPoderFiltersReq>(formatGenCartaPoderReqSchema(INITIAL_VALUES_GENFILTERS_CP));
  const [listCartasPoder, setListCartasPoder] = useState<IGenCartaPoderResp[]>([]);
  const [listSelectedCPFirma, setListSelectedCPFirma] = useState<IGenCartaPoderResp[]>([]);
  const modalUploadSignedCP = useModal();
  const [clienteCartaPoder, setClienteCartaPoder] = useState<IGenCartaPoderResp>(null);
  const modalGeneratedCPoder = useModal();
  const [fileNameModal, setFileNameModal] = useState<string>(null);

  const openModalGeneratedCPoder = (fileName: string) => {
    setFileNameModal(fileName);
    modalGeneratedCPoder.openModal();
  }

  const closeModalGeneratedCPoder = () => {
    setFileNameModal(null);
    modalGeneratedCPoder.closeModal()
  }

  const openModalUploadSignedCP = (row: IGenCartaPoderResp) => {
    setClienteCartaPoder(row);
    modalUploadSignedCP.openModal();
  }

  const closeModalUploadSignedCP = () => {
    setClienteCartaPoder(null);
    modalUploadSignedCP.closeModal()
  }

  const setUrlSearchPagParams = (newData: Partial<IPaginationParams>) => {
    setUrlSearchPagParamsRaw(prev => ({ ...prev, ...newData }));
  };

  const handleSelectCartasPoder = (cartaPoder: IGenCartaPoderResp) => {

    const isFindCustomer = listCartasPoder.some(
      (cust) => JSON.stringify(cust) === JSON.stringify(cartaPoder)
    );

    setListCartasPoder((prev) =>
      isFindCustomer
        ? prev.filter((item) =>
          !(item.anioAsamblea === cartaPoder.anioAsamblea && item.codParticipe === cartaPoder.codParticipe
            && item.codFondo === cartaPoder.codFondo
          )
        )
        : [...(prev || []), cartaPoder]
    );

  };

  const toggleSelectAllRows = (cartasP: IGenCartaPoderResp[]) => {
    if (listCartasPoder.length > 0) {
      setListCartasPoder([]);
    } else {
      const cartasPAprov = [...cartasP]
        .filter(cp =>
          (cp.estado === STATES_CARTAPODER.PENDING.ID || cp.estado === STATES_CARTAPODER.GENERATED.ID
            || cp.estado === STATES_CARTAPODER.PEND_SIGNATURE.ID
          ) &&
          cp.enableCP)
      setListCartasPoder(cartasPAprov);
    }
  }

  const resetSelectedCartasPoder = () => {
    setListCartasPoder([]);
  };

  const handleSelectCPFirma = (cartaPoder: IGenCartaPoderResp) => {

    const isFindCP = listSelectedCPFirma.some(
      (cust) => JSON.stringify(cust) === JSON.stringify(cartaPoder)
    );

    setListSelectedCPFirma((prev) =>
      isFindCP
        ? prev.filter((item) =>
          !(item.anioAsamblea === cartaPoder.anioAsamblea && item.codParticipe === cartaPoder.codParticipe
            && item.codFondo === cartaPoder.codFondo
          )
        )
        : [...(prev || []), cartaPoder]
    );

  };

  const toggleSelectFirmaAllRows = (cartasP: IGenCartaPoderResp[]) => {

    if (listSelectedCPFirma.length > 0) {
      setListSelectedCPFirma([]);
    } else {
      const cartasPAprov = [...cartasP]
        .filter(cp =>
          (cp.estado === STATES_CARTAPODER.PEND_SIGNATURE.ID || cp.estado === STATES_CARTAPODER.GENERATED.ID) &&
          cp.tipoFirma === TIPO_FIRMA.DIGITAL)
      setListSelectedCPFirma(cartasPAprov);
    }
  }

  const resetSelectedCPFirma = () => {
    setListSelectedCPFirma([]);
  };

  return (
    <GeneradorCPContext.Provider
      value={{
        listCPoderTable,
        setListCPoderTable,
        urlSearchPagParams,
        setUrlSearchPagParams,
        generadorCPFiltersBody,
        setGeneradorCPFiltersBody,
        listCartasPoder,
        toggleSelectAllRows,
        handleSelectCartasPoder,
        resetSelectedCartasPoder,
        listSelectedCPFirma,
        toggleSelectFirmaAllRows,
        handleSelectCPFirma,
        resetSelectedCPFirma,
        modalUploadSignedCP: {
          ...modalUploadSignedCP,
          closeModal: closeModalUploadSignedCP
        },
        openModalUploadSignedCP,
        clienteCartaPoder,
        modalGeneratedCPoder: {
          ...modalGeneratedCPoder,
          closeModal: closeModalGeneratedCPoder
        },
        openModalGeneratedCPoder,
        fileNameModal
      }}
    >
      {children}
    </GeneradorCPContext.Provider>
  )
}

export const useGeneradorCPContext = (): GenCartaPoderContextType => {
  const context = useContext(GeneradorCPContext);

  if (!context) {
    throw new Error(
      'useRegisterApplication must be used within a RegisterOrdersProvider',
    );
  }
  return context;
}