"use client";

import { Box } from "@mui/material";
import { ProductCompanyCard } from "../ProductCompanyCard/ProductCompanyCard";
import type { ProductsCardsSectionProps } from "./interfaces/ProductsCardsSectionProps";

export const ProductsCardsSection = ({
  companies,
  selectedCompanyId,
  onSelectCompany,
}: ProductsCardsSectionProps) => (
  <Box
    sx={{
      padding: "36px 40px 48px",
      display: "flex",
      flexWrap: "wrap",
      gap: "40px",
      justifyContent: "center",
    }}
  >
    {companies.map((company) => (
      <ProductCompanyCard
        key={company.id}
        company={company}
        isActive={selectedCompanyId === company.id}
        onClick={() => onSelectCompany(company.id)}
      />
    ))}
  </Box>
);
