"use client";

import { CustomModal } from "@ui/CustomModal/CustomModal";
import { OBSERVATION_CATALOG } from "modules/monthly-payments/const";
import { IExpensePanelRow } from "modules/monthly-payments/interface/monthly-payments-ui.interface";

interface Props {
  open: boolean;
  onClose: () => void;
  row: IExpensePanelRow | null;
}

export const ModalObservations = ({ open, onClose, row }: Props) => {
  const types = row?.observationTypes ?? [];

  return (
    <CustomModal open={open} onClose={onClose} width="560px">
      <div className="px-8 pt-8 pb-6">
        <h2 className="text-blue-400 text-xl font-semibold mb-1">
          Detalle de observaciones
        </h2>
        <p className="text-gray-50 text-sm mb-6">
          {row
            ? `Fondo ${row.codFondo} · ${row.nombreFondo} · ${row.codMoneda} · ${row.bancoCargo}`
            : ""}
        </p>

        {types.length === 0 ? (
          <p className="text-gray-350 text-sm">
            Este registro no tiene observaciones registradas.
          </p>
        ) : (
          <ul className="flex flex-col gap-4">
            {types.map((type) => {
              const item = OBSERVATION_CATALOG[type];
              return (
                <li
                  key={type}
                  className="flex gap-3 items-start border border-[#F0E2BE] bg-[#FCF8EC] rounded-lg p-4"
                >
                  <span className="mt-1 shrink-0 w-6 h-6 rounded-full bg-[#D69F1A] text-white flex items-center justify-center text-xs font-bold">
                    !
                  </span>
                  <div>
                    <p className="text-blue-400 font-semibold text-sm mb-1">
                      {item.label}
                    </p>
                    <p className="text-gray-350 text-sm leading-relaxed">
                      {row ? item.build(row) : ""}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </CustomModal>
  );
};
