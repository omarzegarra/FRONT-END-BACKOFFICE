"use client";

import { ImportantFactsProvider } from "../provider/ImportantFactsProvider";
import { ImportantFacts } from "../ui/ImportantFacts";

export const ImportantFactsLayout = () => {
  return (
    <ImportantFactsProvider>
      <ImportantFacts />
    </ImportantFactsProvider>
  );
};
