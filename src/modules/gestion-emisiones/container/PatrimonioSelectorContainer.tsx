"use client";

import { Box } from "@mui/material";
import { Breadcrumb } from "modules/gestion-emisiones/shared/Breadcrumb";
import { EmisionesSelectorCard } from "../components/dashboard/components/EmisionesSelectorCard";
import { useRouter } from "next/navigation";
import { usePatrimoniosQuery } from "modules/gestion-emisiones/hooks/queries/usePatrimoniosQuery";
import { useState } from "react";

interface Props {
  mode: "emisiones" | "revision";
  title: string;
}

export const PatrimonioSelectorContainer = ({ mode, title }: Props) => {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const { data: patrimonios = [], isFetching } = usePatrimoniosQuery(search);

  if (mode === "emisiones") {
    title = "Emisiones";
  } else {
    title = "Revisión";
  }

  return (
    <Box sx={{ mt: "12px" }}>
      <EmisionesSelectorCard
        patrimonios={patrimonios}
        selectedPatrimonio=""
        onSelect={(value) =>
          router.push(`/intranet/gestion-emisiones/${mode}/${value}`)
        }
        onSearch={setSearch}
        isLoading={isFetching}
        title={title}
      >
        <Breadcrumb
          items={[
            {
              label: "Gestión de Emisiones",
              href: "/intranet/gestion-emisiones",
            },
            { label: mode === "revision" ? "Revisión" : "Emisiones" },
          ]}
        />
      </EmisionesSelectorCard>
    </Box>
  );
};
