"use client";

import { ImportantFactsProvider } from "../provider/ImportantFactsProvider";
import { ReviewImportantFacts } from "../ui/ReviewImportantFacts";

export const ReviewImportantFactsLayout = () => {
  return (
    <ImportantFactsProvider>
      <ReviewImportantFacts />
    </ImportantFactsProvider>
  );
};
