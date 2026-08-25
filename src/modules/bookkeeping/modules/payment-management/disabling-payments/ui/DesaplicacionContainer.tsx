'use client';

import { useEffect } from "react";
import { useQueryParamsDesaplicacionStore } from "../store/useQueryParamsDesaplicacionStore";
import { RowSelectProvider } from "@global/providers/RowSelectProvider";
import { FilterBoxDesaplicacionManagement } from "./FilterBoxAssetManagement/FilterBoxDesaplicacionManagement";
import { DesaplicacionTable } from "./AdministrationTable/DesaplicacionTable";

export const DesaplicacionContainer = () => {
  const resetState = useQueryParamsDesaplicacionStore((state) => state.resetState);

  useEffect(() => {
    return () => {
      resetState();
    };
  }, [resetState]);

  return (
    <RowSelectProvider>
      <div className="w-full space-y-4">
        <FilterBoxDesaplicacionManagement />
        <DesaplicacionTable />
      </div>
    </RowSelectProvider>
  );
};
