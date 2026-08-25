"use client"

import { MainCalendarProvider } from "../provider/MainCalendarProvider"
import { MainCalendar } from "../ui/MainCalendar"


export const MainCalendarLayout = () => {
  return (
    <MainCalendarProvider>
      <MainCalendar/>
    </MainCalendarProvider>
  )
}
