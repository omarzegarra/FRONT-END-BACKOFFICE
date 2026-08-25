import { create } from "zustand";
import { IGetListClientesPaginadoBody, IPageRequest } from "../interface/clients.interface";

export const INITIAL_VALUES_URL = {
    page: 1,
    size: 5,
};

export const DEFAULT_VALUES_CLIENTS_FILTER = {
    codFunc: null,
    fechaCierre: "",
    cpHab: "",
    codCli: null
}

interface State {
    urlParams: IPageRequest;
    bodyRequest: IGetListClientesPaginadoBody
}

interface Actions {
    setBodyRequest: (data: Partial<State["bodyRequest"]>) => void;
    setUrlParams: (data: Partial<State["urlParams"]>) => void
}

export const useFilterParamsClient = create<State & Actions>()(
    (set, get) => ({
        urlParams: {
            ...INITIAL_VALUES_URL
        },
        bodyRequest: {
            ...DEFAULT_VALUES_CLIENTS_FILTER
        },
        setBodyRequest: (newData: Partial<State["bodyRequest"]>) => {
            const newInitialValues = { ...get().bodyRequest, ...newData };
            set(() => ({ ...get(), bodyRequest: newInitialValues }));
        },
        setUrlParams: (newData: Partial<State["urlParams"]>) => {
            const newInitialValues = { ...get().urlParams, ...newData };
            set(() => ({ ...get(), urlParams: newInitialValues }));
        },
    })
)