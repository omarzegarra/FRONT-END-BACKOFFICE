"use client";

import { useState } from "react";
import { SparklesIcon, XMarkIcon } from "@heroicons/react/24/solid";

export default function FloatingIAButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* BOTON FLOTANTE IA */}
      <div className="fixed bottom-[88px] right-6 z-[99999] group">
        <button
          onClick={() => setOpen(true)}
          className="relative bg-gradient-to-br from-violet-600 to-indigo-700 hover:from-violet-500 hover:to-indigo-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 flex items-center justify-center hover:scale-110 hover:shadow-violet-500/40"
        >
          <SparklesIcon className="w-6 h-6" />
          <span className="absolute inset-0 rounded-full bg-violet-400 animate-ping opacity-20" />
        </button>

        {/* Badge CORIL IA */}
        <span className="absolute -top-2 -left-4 bg-gradient-to-r from-pink-500 to-rose-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full shadow-lg pointer-events-none">
          CORIL IA
        </span>

        {/* TOOLTIP */}
        <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap bg-gray-900 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition pointer-events-none shadow-lg">
          IA Coril
        </div>
      </div>

      {/* MODAL */}
      {open && (
        <div className="fixed inset-0 z-[999999] bg-black/60 backdrop-blur-sm flex items-center justify-center">
          <div className="relative bg-white rounded-2xl shadow-2xl w-[90vw] h-[85vh] flex flex-col overflow-hidden border border-gray-200">
            {/* HEADER */}
            <div className="flex items-center justify-between px-5 py-3 bg-gradient-to-r from-violet-600 to-indigo-700">
              <div className="flex items-center gap-2.5">
                <div className="bg-white/20 rounded-lg p-1.5">
                  <SparklesIcon className="w-5 h-5 text-white" />
                </div>
                <h2 className="font-semibold text-white text-sm tracking-wide">
                  CORIL IA
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href="https://ia.corpcoril.local/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/25 transition-colors"
                  title="Abrir en nueva pestaña"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-white">
                    <path fillRule="evenodd" d="M4.25 5.5a.75.75 0 0 0-.75.75v8.5c0 .414.336.75.75.75h8.5a.75.75 0 0 0 .75-.75v-4a.75.75 0 0 1 1.5 0v4A2.25 2.25 0 0 1 12.75 17h-8.5A2.25 2.25 0 0 1 2 14.75v-8.5A2.25 2.25 0 0 1 4.25 4h5a.75.75 0 0 1 0 1.5h-5Zm7.25-.938a.75.75 0 0 1 .75-.75h3.5a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0V6.31l-5.72 5.72a.75.75 0 1 1-1.06-1.06l5.72-5.72h-1.69a.75.75 0 0 1-.75-.75Z" clipRule="evenodd" />
                  </svg>
                </a>
                <button
                  onClick={() => setOpen(false)}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/25 transition-colors"
                >
                  <XMarkIcon className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>

            {/* CONTENIDO */}
            <div className="flex-1">
              <iframe
                src="https://ia.corpcoril.local/"
                className="w-full h-full border-none"
                allow="clipboard-read; clipboard-write"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
