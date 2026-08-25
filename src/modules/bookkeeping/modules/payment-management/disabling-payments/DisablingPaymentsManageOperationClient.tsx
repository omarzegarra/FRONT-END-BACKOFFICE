'use client';

import dynamic from 'next/dynamic';

const DisablingPaymentsManageOperationContainer = dynamic(
  () =>
    import('./DisablingPaymentsManageOperationContainer').then(
      (module) => module.DisablingPaymentsManageOperationContainer
    ),
  { ssr: false }
);

export const DisablingPaymentsManageOperationClient = () => {
  return <DisablingPaymentsManageOperationContainer />;
};