"use client";

import { SabAppsPlatformAdminView } from "../sab-apps-platform-admin";

interface BolsappAdminViewProps {
  abbreviation: string;
}

export const BolsappAdminView = ({ abbreviation }: BolsappAdminViewProps) => (
  <SabAppsPlatformAdminView
    abbreviation={abbreviation}
    platformSlug="bolsapp"
    pageTitle="Bolsapp"
  />
);
