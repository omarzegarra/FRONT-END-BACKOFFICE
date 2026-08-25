"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Box } from "@mui/material";
import { toast } from "react-toastify";
import { VerHechoImportancia } from "modules/important-facts/ui/components/VerHechoImportancia";
import { getFondos } from "modules/important-facts/services/important-facts.service";
import { IFondoItem } from "modules/important-facts/interfaces/important-facts.interface";
import { useImportantFactsRefreshStore } from "modules/important-facts/store/useImportantFactsRefreshStore";

const NuevoHechoImportanciaPage = () => {
  const router = useRouter();
  const requestRefresh = useImportantFactsRefreshStore((state) => state.requestRefresh);
  const [fondos, setFondos] = useState<IFondoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [initialLoading, setInitialLoading] = useState(true);
  const [urlParams, setUrlParams] = useState({ page: 1, size: 10 });
  const [searchTerm, setSearchTerm] = useState("");
  const [allFondos, setAllFondos] = useState<IFondoItem[]>([]);
  const [totalElements, setTotalElements] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const loadAllFondos = useCallback(async () => {
    try {
      setLoading(true);
      const lista = await getFondos(1, 99999);
      const allItems = lista?.lista ?? [];
      setAllFondos(allItems);
    } catch (error) {
      console.error("Error fetching fondos:", error);
      setAllFondos([]);
    } finally {
      setLoading(false);
      setInitialLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAllFondos();
  }, [loadAllFondos]);

  useEffect(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();
    const filteredItems = !normalizedSearch
      ? allFondos
      : allFondos.filter((item) =>
          `${item.codigo} ${item.descripcion} ${item.adicional ?? ""}`
            .toLowerCase()
            .includes(normalizedSearch),
        );

    const effectiveSize = Math.max(1, urlParams.size);
    const computedTotalPages = Math.max(1, Math.ceil(filteredItems.length / effectiveSize));
    const safePage = Math.min(urlParams.page, computedTotalPages);
    const start = (safePage - 1) * effectiveSize;
    const paginated = filteredItems.slice(start, start + effectiveSize);

    setFondos(paginated);
    setTotalElements(filteredItems.length);
    setTotalPages(computedTotalPages);

    if (safePage !== urlParams.page) {
      setUrlParams((prev) => ({ ...prev, page: safePage }));
    }
  }, [allFondos, searchTerm, urlParams.page, urlParams.size]);

  const handleBack = () => {
    router.push("/intranet/hechos-de-importancia/registro-hechos-de-importancia");
  };

  const handleSave = (result: { id: number; status: string }) => {
    console.log("Hecho de importancia creado:", result);
    toast.success("Hecho de importancia creado correctamente");
    requestRefresh();
    router.push("/intranet/hechos-de-importancia/registro-hechos-de-importancia");
  };

  if (initialLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "400px",
        }}
      >
        Cargando...
      </Box>
    );
  }

  return (
    <VerHechoImportancia
      fondos={fondos}
      totalElements={totalElements}
      totalPages={totalPages}
      urlParams={urlParams}
      onUrlParamsChange={(data) => {
        setUrlParams((prev) => {
          const next = { ...prev, ...data };
          if (data.size && data.size !== prev.size) {
            next.page = 1;
          }
          return next;
        });
      }}
      onSearchChange={(value) => setSearchTerm(value)}
      onBack={handleBack}
      onSave={handleSave}
    />
  );
};

export default NuevoHechoImportanciaPage;
