import { Popover } from '@mui/material';
import React from 'react';
import { statusOptions } from '../../const/mocks';
import { CheckBlueIcon } from '@global/icons';

interface Props {
  id: string;
  anchorEl: HTMLButtonElement | null;
  getStyle: (statusToCheck: string) => string;
  status: string;
  handleStatusSelect: (newStatus: string) => void;
  showStatusPopupModal: {
    open: boolean;
    closeModal: () => void;
    openModal: () => void;
  };
}

const NEXT: Record<string, string[]> = { 
  REGISTRADO: ["OPERATIVO"],
  OPERATIVO: [/*"LIQUIDADO",*/ "RESTITUCION", "REVERSION"],
  LIQUIDADO: ["OPERATIVO"],
  RESTITUCION: ["OPERATIVO"],
  REVERSION: ["OPERATIVO"],
};

export const CustomPopoverChangeStatus = ({
  anchorEl,
  getStyle,
  handleStatusSelect,
  id,
  showStatusPopupModal,
  status,
}: Props) => {
  const cur = status?.trim().toUpperCase();
  const allowed = [cur, ...(NEXT[cur] ?? [])];
  const filtered = statusOptions.filter((o) => allowed.includes(o.value));

  return (
    <Popover
      id={id}
      open={showStatusPopupModal.open}
      anchorEl={anchorEl}
      onClose={showStatusPopupModal.closeModal}
      anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
    >
      <div className="flex flex-col">
        {filtered.map((option) => (
          <button
            key={option.value}
            className={`w-full px-4 py-2 ${getStyle(option.value)} flex items-center justify-between gap-4 font-medium text-sm`}
            onClick={() => option.value !== cur && handleStatusSelect(option.value)}
          >
            {option.label}
            {cur === option.value && <CheckBlueIcon className="text-base" />}
          </button>
        ))}
      </div>
    </Popover>
  );
};
