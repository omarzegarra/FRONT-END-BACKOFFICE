"use client";

import { useState } from "react";
import { SignalIcon, XMarkIcon } from "@heroicons/react/24/solid";

export default function FloatingStatusButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* BOTON FLOTANTE */}
      <div className="fixed bottom-6 right-6 z-[99999] group">
        <button
          onClick={() => setOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-2xl transition-all duration-300 flex items-center justify-center hover:scale-110"
        >
          <SignalIcon className="w-6 h-6" />
        </button>

        {/* TOOLTIP */}
        <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap bg-gray-900 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition pointer-events-none shadow-lg">
          Estado de Sistemas
        </div>
      </div>

      {/* MODAL */}
      {open && (
        <div className="fixed inset-0 z-[999999] bg-black/60 backdrop-blur-sm flex items-center justify-center">
          <div className="relative bg-white rounded-2xl shadow-2xl w-[90vw] h-[85vh] flex flex-col overflow-hidden border border-gray-200">
            {/* HEADER */}
            <div className="flex items-center justify-between px-5 py-3 bg-gradient-to-r from-blue-600 to-blue-700">
              <div className="flex items-center gap-2.5">
                <div className="bg-white/20 rounded-lg p-1.5">
                  <SignalIcon className="w-5 h-5 text-white" />
                </div>
                <h2 className="font-semibold text-white text-sm tracking-wide">
                  Estado de Sistemas
                </h2>
              </div>

              <button
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/25 transition-colors"
              >
                <XMarkIcon className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* CONTENIDO */}
            <div className="flex-1">
              <iframe
                src="https://kuma.corpcoril.local/status/grupocoril"
                className="w-full h-full border-none"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
