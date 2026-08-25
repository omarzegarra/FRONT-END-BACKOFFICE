"use client";

import { FondosPlatformAdminView } from "../fondos-platform-admin";

interface FondosMutuosAdminViewProps {
  abbreviation: string;
}

export const FondosMutuosAdminView = ({
  abbreviation,
}: FondosMutuosAdminViewProps) => (
  <FondosPlatformAdminView
    abbreviation={abbreviation}
    platformSlug="fondos-mutuos"
    pageTitle="Fondos Mutuos"
  />
);
