"use client"

import { ConciliarCavali } from "../ui/ConciliarCavali"
import { ConciliarCavaliProvider } from "../provider/ConciliarCavaliProvider"


export const ConciliarCavaliLayout = () => {
  return (
    <ConciliarCavaliProvider>
        <ConciliarCavali/>
    </ConciliarCavaliProvider>
  )
}
