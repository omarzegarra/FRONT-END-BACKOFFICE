"use client";

import { ClientesProvider } from '../provider/ClientesProvider'
import { Clientes } from '../ui/Clientes';

export const ClientesLayout = () => {
  return (
    <ClientesProvider>
        <Clientes />
    </ClientesProvider>
  )
}
