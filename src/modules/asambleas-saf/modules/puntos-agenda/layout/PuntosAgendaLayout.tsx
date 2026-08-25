"use client";

import { PuntosAgendaProvider } from '../provider/PuntosAgendaProvider'
import { PuntosAgenda } from '../ui/PuntosAgenda'

export const PuntosAgendaLayout = () => {
  return (
    <PuntosAgendaProvider>
        <PuntosAgenda />
    </PuntosAgendaProvider>
  )
}
