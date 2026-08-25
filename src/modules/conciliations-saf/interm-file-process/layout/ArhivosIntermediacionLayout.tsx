"use client"

import { ArchivosIntermediacionProvider } from "../provider/ArchivosIntermediacionProvider"
import { ArchivosIntermediacion } from "../ui/ArchivosIntermediacion"

export const ArhivosIntermediacionLayout = () => {
  return (
    <ArchivosIntermediacionProvider>
        <ArchivosIntermediacion/>
    </ArchivosIntermediacionProvider>
  )
}
