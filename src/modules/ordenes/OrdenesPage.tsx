'use client';

import { FiltersOrdenes } from './components/FiltersOrdenes/FiltersOrdenes';
import { TablaOrdenes } from './components/TablaOrdenes/TablaOrdenes';

export const OrdenesPage = () => {
  return (
    <div className='space-y-4 p-4'>
      <h1 className='text-xl font-semibold text-gray-800'>Mantenimiento de Órdenes</h1>
      <FiltersOrdenes />
      <TablaOrdenes />
    </div>
  );
};
