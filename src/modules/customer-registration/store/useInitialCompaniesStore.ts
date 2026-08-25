// stores/useCustomerCompaniesStore.ts
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { ICustomerCompaniesResponse } from "../interface/customer-companies.interface";


interface CustomerCompaniesState {
  companies: ICustomerCompaniesResponse[] | null;
  setCompanies: (companies: ICustomerCompaniesResponse[]) => void;
  clearCompanies: () => void;
}

export const useInitialCompaniesStore = create<CustomerCompaniesState>()(
  persist(
    (set) => ({
      companies: null,
      setCompanies: (companies) => set({ companies }),
      clearCompanies: () => set({ companies: null }),
    }),
    {
      name: "customer-companies", // Clave en sessionStorage
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);