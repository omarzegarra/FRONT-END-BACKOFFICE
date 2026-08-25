import { CustomPopover } from '@ui/Atoms/CustomPopover'
import React from 'react'

export const WhatIsPepPopover = () => {
  return (
    <CustomPopover
      classNameButton="ml-2"
      anchorOrigin={{
        horizontal: "right",
        vertical: "top",
      }}
      transformOrigin={{
        horizontal: "left",
        vertical: "bottom",
      }}
    >
      <p className="text-xs font-medium text-justify">PEP:</p>
      <p className="text-xs font-normal text-justify pr-6">
        Personas que hayan cumplido funciones públicas destacadas en los cinco (5) últimos años, en el territorio nacional o extranjero y cuyas circunstancias financieras puedan ser objeto de interés público.
      </p>
    </CustomPopover>
  )
}
