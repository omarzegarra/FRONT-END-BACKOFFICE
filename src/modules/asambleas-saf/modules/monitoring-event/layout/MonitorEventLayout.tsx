"use client";

import { MonitorEventProvider } from "../provider/MonitorEventProvider";
import { MonitoringEvent } from "../ui/MonitoringEvent";

export const MonitorEventLayout = () => {
  return (
    <MonitorEventProvider>
        <MonitoringEvent />
    </MonitorEventProvider>
  )
}