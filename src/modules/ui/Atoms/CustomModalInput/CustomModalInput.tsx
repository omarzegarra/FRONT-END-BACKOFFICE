import { WarningIcon } from "@global/icons";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useState } from "react";
import { CustomButton } from "../CustomButton/CustomButton";

export interface ExchangeRateForm {
  exchangeRateBuying: number;
  exchangeRateSelling: number;
}

interface Props {
  open: boolean;
  onClose: () => void;
  onConfirm: (data: ExchangeRateForm) => void;
  title: string;
  content: string;
  labelPrimary?: string;
  labelSecundary?: string;
}

export const CustomModalInput = ({
  open,
  onClose,
  onConfirm,
  title,
  content,
  labelPrimary = 'Confirmar',
  labelSecundary = 'Cancelar',
}: Props) => {
  const [buyingExchangeRate, setBuyingExchangeRate] = useState<string>('');
  const [sellingExchangeRate, setSellingExchangeRate] = useState<string>('');

  const [errorBuying, setErrorBuying] = useState<string | null>(null);
  const [errorSelling, setErrorSelling] = useState<string | null>(null);

  const handleConfirm = () => {
    if (!buyingExchangeRate || Number(buyingExchangeRate) <= 0) {
      setErrorBuying('Ingrese un tipo de cambio válido');
      return;
    }
    if (!sellingExchangeRate || Number(sellingExchangeRate) <= 0) {
      setErrorSelling('Ingrese un tipo de cambio válido');
      return;
    }
    onConfirm({
      exchangeRateBuying: Number(buyingExchangeRate),
      exchangeRateSelling: Number(sellingExchangeRate),
    });
    setBuyingExchangeRate('');
    setErrorBuying(null);
    setSellingExchangeRate('');
    setErrorSelling(null);
  };

  return (
    <CustomModal open={open} onClose={onClose}>
      <div className="relative mt-12">
        <div className="flex flex-col gap-6 px-6 py-4 w-full">
            <div className="flex flex-col items-center text-center gap-3">
              <WarningIcon className="size-16 text-blue-300" />
              <h3 className="text-2xl font-bold text-gray-800">
                {title}
              </h3>
              <p className="text-sm text-gray-600">
                {content}
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700">
                  COMPRA
                </label>
                <input
                  type="number"
                  placeholder="Ej. 3.742"
                  value={buyingExchangeRate}
                  onChange={(e) => setBuyingExchangeRate(e.target.value)}
                  className="
                    border rounded-md px-3 py-2 text-sm
                    text-gray-900
                    caret-gray-900
                  "
              />
                {errorBuying && (
                  <span className="text-xs text-red-500">{errorBuying}</span>
                )}
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700">
                  VENTA
                </label>
                <input
                  type="number"
                  placeholder="Ej. 3.742"
                  value={sellingExchangeRate}
                  onChange={(e) => setSellingExchangeRate(e.target.value)}
                  className="
                    border rounded-md px-3 py-2 text-sm
                    text-gray-900
                    caret-gray-900
                  "
              />
                {errorSelling && (
                  <span className="text-xs text-red-500">{errorSelling}</span>
                )}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <CustomButton variant="outline" onClick={onClose}>
                {labelSecundary}
              </CustomButton>

              <CustomButton onClick={handleConfirm}>
                {labelPrimary}
              </CustomButton>
            </div>
        </div>
      </div>
      
    </CustomModal>
  );
};