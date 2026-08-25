"use client";

import { DropzoneGenerate1666 } from "./components/DropzoneGenerate1666";
import { FormGenerate1666 } from "./components/FormGenerate1666";

export const Form166 = () => {
  return (
    <div className="max-w-7xl mx-auto w-full mt-10 md:mt-20">
      <div className="grid grid-cols-1 md:grid-cols-2 text-black">
        <div className="md:border-r-2 md:border-dashed md:border-blue-200">
          <header className="py-2 text-center text-blue-200 font-bold border-b-2 border-b-blue-200 text-sm sm:text-base">
            <h2>Generar TXT</h2>
          </header>
          <div className="p-2 py-8 sm:p-8">
            <FormGenerate1666 />
          </div>
        </div>
        <div>
          <header className="py-2 text-center text-blue-200 font-bold border-b-2 border-b-blue-200 text-sm sm:text-base">
            <h2>Generar TXT desde Excel</h2>
          </header>
          <div className="p-2 py-8 sm:p-8">
            <DropzoneGenerate1666 />
          </div>
        </div>
      </div>
    </div>
  );
};
