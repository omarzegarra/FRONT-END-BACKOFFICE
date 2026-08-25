import { create } from "zustand";
import { SincronizacionState } from "../interface/sincronizacion.interface";
import { INITIAL_STATE } from "../const";
import { persist } from "zustand/middleware";

type SetStateFn = (partial: Partial<SincronizacionState> | ((prev: SincronizacionState) => Partial<SincronizacionState>)) => void;

interface SincronizacionStore extends SincronizacionState {
    setState: SetStateFn;
    resetState: () => void;
}

export const useSincronizacionStore = create<SincronizacionStore>()(
    persist(
        (set) => ({
            ...INITIAL_STATE,
            setState: (partial) =>
                set((prev) => ({
                    ...prev,
                    ...(typeof partial === 'function' ? partial(prev) : partial),
                })),
            resetState: () => set({ ...INITIAL_STATE }),
        }),
        {
            name: 'sincronizacion-store',
            partialize: (state): Pick<SincronizacionState, 'step' | 'resumen' | 'tipoDivergencia'> => ({
                step: state.step,
                resumen: state.resumen,
                tipoDivergencia: state.tipoDivergencia,
            }),
        }
    )
);