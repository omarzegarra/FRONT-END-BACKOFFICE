import { ImportantFactsLayout } from 'modules/important-facts/layout/ImportantFactsLayout';
import { Suspense } from 'react';

const ImportantFactsPage = () => {
  return (
    <Suspense>
      <ImportantFactsLayout />
    </Suspense>
  );
};

export default ImportantFactsPage;
