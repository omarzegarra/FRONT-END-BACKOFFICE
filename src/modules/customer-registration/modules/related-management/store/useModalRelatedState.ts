import { create } from "zustand";
import { IRelatedFormat } from "../interfaces/related-management.interface";

interface ModalRelatedState {
    isOpen: boolean;
    currentRelated: Partial<IRelatedFormat>;
    openModal: (related?: Partial<IRelatedFormat>) => void;
    closeModal: () => void;
}

export const useModalRelatedState = create<ModalRelatedState>((set) => ({
    isOpen: false,
    currentRelated: {},
    openModal: (related) => set({ isOpen: true, currentRelated: related }),
    closeModal: () => set({ isOpen: false, currentRelated: {} }),
}));