"use client";

import { FondosPlatformAdminView } from "../fondos-platform-admin";

interface FondosInversionAdminViewProps {
  abbreviation: string;
}

export const FondosInversionAdminView = ({
  abbreviation,
}: FondosInversionAdminViewProps) => (
  <FondosPlatformAdminView
    abbreviation={abbreviation}
    platformSlug="fondos-inversion"
    pageTitle="Fondos de inversión"
  />
);
