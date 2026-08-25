import { create } from "zustand";
import { FILTERS_DINAMICA_CONTABLE_DEFAULT } from "../const";
import { DinamicaContableSchema } from "../schema/dinamica-contable.schema";
import { IDinamicaContableReglaItem, IDinamicaTransaccionItem } from "../interface/dinamica-contable.interface";

// const INITIAL_URL_PARAMS = {
//     page: 1,
//     size: 5,
// };

// type LocalRegla = IDinamicaContableReglaItem & {
//     patrimonio?: string;
//     transacciones?: string;
//     moneda?: string;
// }

// interface TransaccionLocalOptions {
//     label: string;
//     value: string;
//     trx?: number;
//     descripcion?: string;
//     patrimonio: string;
// }

// interface State {
//     urlParams: {
//         page: number;
//         size: number;
//     };
//     bodyRequest: DinamicaContableSchema;
//     localReglas: LocalRegla[];
//     localTransacciones: TransaccionLocalOptions[];
//     isConfigurationValid: boolean;
//     removedReglaKeys: string[];
    
// }

// interface Actions {
//     setUrlParams: (data: Partial<State["urlParams"]>) => void;
//     setBodyRequest: (data: Partial<State["bodyRequest"]>) => void;
//     goToPage: (page: number) => void;
//     applyFilters: (data: DinamicaContableSchema) => void;
//     addLocalRegla: (regla: LocalRegla) => void;
//     addLocalTransaccion: (transaccion: TransaccionLocalOptions) => void;
//     removeReglaLocal: (key: string) => void;
//     setConfigurationValid: (isValid: boolean) => void;
//     resetState: () => void;
// }

// export const useDinamicaContableParams = create<State & Actions>()(
//     (set) => ({
//         urlParams: INITIAL_URL_PARAMS,
//         bodyRequest: FILTERS_DINAMICA_CONTABLE_DEFAULT,
//         localReglas: [],
//         localTransacciones: [],
//         isConfigurationValid: false,
//         removedReglaKeys: [],

//         setUrlParams: (newData) => {
//             set((state) => ({ 
//                 urlParams: { ...state.urlParams, ...newData }
//             }));
//         },

//         setBodyRequest: (newData) => {
//             set((state) => ({
//                 bodyRequest: { ...state.bodyRequest, ...newData }
//             }));
//         },

//         goToPage: (page) => {
//             set((state) => ({
//                 urlParams: { ...state.urlParams, page }
//             }));
//         },

//         applyFilters: (data) => {
//             set(() => ({
//                 bodyRequest: data,
//                 urlParams: { ...INITIAL_URL_PARAMS, page: 1 },
//                 isConfigurationValid: false,
//                 removedReglaKeys: [],
//             }));
//         },

//         addLocalRegla: (regla) => {
//             set((state) => ({
//                 localReglas: [ ...state.localReglas, regla ],
//                 isConfigurationValid: false,
//             }));
//         },

//         addLocalTransaccion: (transaccion) => {
//             set((state) => ({
//                 localTransacciones: [
//                     ...state.localTransacciones.filter((item) =>
//                         !(item.patrimonio === transaccion.patrimonio && item.value === transaccion.value)
//                     ),
//                     transaccion,
//                 ],
//             }));
//         },

//         removeReglaLocal: (key) => {
//             set((state) => ({
//                 removedReglaKeys: [ ...state.removedReglaKeys, key ],
//                 isConfigurationValid: false,
//             }));
//         },

//         setConfigurationValid: (isValid) => {
//             set(() => ({
//                 isConfigurationValid: isValid,
//             }));
//         },

//         resetState: () => {
//             set(() => ({
//                 urlParams: INITIAL_URL_PARAMS,
//                 bodyRequest: FILTERS_DINAMICA_CONTABLE_DEFAULT,
//                 localReglas: [],
//                 isConfigurationValid: false,
//                 removedReglaKeys: [],
//             }));
//         },
//     })
// );

const INITIAL_URL_PARAMS = {
    page: 1,
    size: 5,
    busquedaTransaccion: "",
};

type LocalRegla = IDinamicaContableReglaItem & {
    patrimonio?: string;
    transacciones?: string;
    moneda?: string;
}

interface TransaccionLocalOptions {
    label: string;
    value: string;
    trx?: number;
    descripcion?: string;
    patrimonio: string;
}

interface State {
    urlParams: { page: number; size: number; };
    bodyRequest: DinamicaContableSchema;
    localReglas: LocalRegla[];
    localTransacciones: TransaccionLocalOptions[];
    isConfigurationValid: boolean;
    removedReglaKeys: string[];
    transaccionActiva: IDinamicaTransaccionItem | null;
    busquedaTransaccion: string;
}

interface Actions {
    setUrlParams: (data: Partial<State["urlParams"]>) => void;
    setBodyRequest: (data: Partial<State["bodyRequest"]>) => void;
    goToPage: (page: number) => void;
    applyFilters: (data: DinamicaContableSchema) => void;
    addLocalRegla: (regla: LocalRegla) => void;
    addLocalTransaccion: (transaccion: TransaccionLocalOptions) => void;
    removeReglaLocal: (key: string) => void;
    setConfigurationValid: (isValid: boolean) => void;
    setTransaccionActiva: (t: IDinamicaTransaccionItem | null) => void;
    resetState: () => void;
    setBusquedaTransaccion: (q: string) => void;
}

export const useDinamicaContableParams = create<State & Actions>()(
    (set) => ({
        urlParams: INITIAL_URL_PARAMS,
        bodyRequest: FILTERS_DINAMICA_CONTABLE_DEFAULT,
        localReglas: [],
        localTransacciones: [],
        isConfigurationValid: false,
        removedReglaKeys: [],
        transaccionActiva: null,
        busquedaTransaccion: "",
        

        setUrlParams: (newData) => set((state) => ({
            urlParams: { ...state.urlParams, ...newData }
        })),

        setBodyRequest: (newData) => set((state) => ({
            bodyRequest: { ...state.bodyRequest, ...newData }
        })),

        goToPage: (page) => set((state) => ({
            urlParams: { ...state.urlParams, page }
        })),

        applyFilters: (data) => set(() => ({
            bodyRequest: data,
            urlParams: { ...INITIAL_URL_PARAMS, page: 1 },
            isConfigurationValid: false,
            removedReglaKeys: [],
            transaccionActiva: null,
            busquedaTransaccion: "",
        })),

        addLocalRegla: (regla) => set((state) => ({
            localReglas: [...state.localReglas, regla],
            isConfigurationValid: false,
        })),

        addLocalTransaccion: (transaccion) => set((state) => ({
            localTransacciones: [
                ...state.localTransacciones.filter((item) =>
                    !(item.patrimonio === transaccion.patrimonio && item.value === transaccion.value)
                ),
                transaccion,
            ],
        })),

        removeReglaLocal: (key) => set((state) => ({
            removedReglaKeys: [...state.removedReglaKeys, key],
            isConfigurationValid: false,
        })),

        setConfigurationValid: (isValid) => set(() => ({
            isConfigurationValid: isValid,
        })),

        setTransaccionActiva: (t) => set(() => ({ transaccionActiva: t })),

        setBusquedaTransaccion: (q) => set(() => ({ busquedaTransaccion: q })),

        resetState: () => set(() => ({
            urlParams: INITIAL_URL_PARAMS,
            bodyRequest: FILTERS_DINAMICA_CONTABLE_DEFAULT,
            localReglas: [],
            isConfigurationValid: false,
            removedReglaKeys: [],
            transaccionActiva: null,
            busquedaTransaccion: "",
        })),
    })
);