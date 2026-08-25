"use client";

import { SabAppsPlatformAdminView } from "../sab-apps-platform-admin";

interface CambipointAdminViewProps {
  abbreviation: string;
}

export const CambipointAdminView = ({
  abbreviation,
}: CambipointAdminViewProps) => (
  <SabAppsPlatformAdminView
    abbreviation={abbreviation}
    platformSlug="cambipoint"
    pageTitle="Cambipoint"
  />
);
