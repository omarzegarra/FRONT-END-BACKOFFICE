import { Suspense } from 'react';
import { OrdenesPage } from 'modules/ordenes/OrdenesPage';

export default function MantenimientoOrdenesPage() {
  return (
    <Suspense>
      <OrdenesPage />
    </Suspense>
  );
}
