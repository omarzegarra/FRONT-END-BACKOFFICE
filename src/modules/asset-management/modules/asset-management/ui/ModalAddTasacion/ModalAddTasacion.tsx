import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { SimpleDropzone } from '@ui/BoxDropzone/ui/SimpleDropzone';
import { useModalAddTasacion } from './useModalAddTasacion';
import { CreateAppraisalBody } from '../../interface/asset-management.interface';
import { useEffect, useState } from 'react';
import { useWatch } from "react-hook-form";

type ModalAddTasacionProps = {
  open: boolean;
  onClose: () => void;
  setAppraisalData?: (data: CreateAppraisalBody) => void;
  setAppraisalDocuments?: (files: File[]) => void;
  assetId?: string;
  mode?: 'standalone' | 'parent';
  companyCode: number;
  currencyIso: string;
  appraisalData?: CreateAppraisalBody;
  appraisalDocuments?: File[];
  defaultValue?: File[]; 
  onSuccess?: () => void;
};

export const ModalAddTasacion = ({
  open,
  onClose,
  setAppraisalData,
  setAppraisalDocuments,
  assetId,
  mode = 'parent',
  companyCode,
  currencyIso,
  appraisalData,
  appraisalDocuments,
  defaultValue = [],
  onSuccess
}: ModalAddTasacionProps) => {
  const {
    control,
    handleSave,
    isValid,
    reset,
    setSelectedFiles,
    setValue
  } = useModalAddTasacion(
    onClose, companyCode, setAppraisalData, setAppraisalDocuments, mode, assetId, onSuccess
  );

  const tasacionDate = useWatch({
    control,
    name: "tasacionDate",
  });

  useEffect(() => {
    if (!open) return;

    if (appraisalData) {
      reset({
        tasadorName: appraisalData.appraiserName ?? "",
        tasacionDate: appraisalData.appraisalDate ?? null,
        valueMarket: appraisalData.marketValue?.toString() ?? "",
        vencimientoTasacionDate: appraisalData.expirationDate ?? null,
        valorRemate: appraisalData.auctionValue?.toString() ?? "",
        tipoCambio: appraisalData.exchangeRate?.toString() ?? "",
        partidaRegistral: appraisalData.registryCode ?? "",
        notaria: appraisalData.notaryName ?? "",
      });
      setSelectedFiles(appraisalDocuments ?? []);
    } else {
      reset();
      setSelectedFiles([]);
    }
  }, [open, appraisalData, appraisalDocuments]);

  const [lockCurrency, setLockCurrency] = useState(false);
  const currencySymbol = currencyIso === "USD" ? "$" : currencyIso === "PEN" ? "S/." : "";
  useEffect(() => {
    if (currencyIso === 'PEN') {
      setLockCurrency(true);

      const currentValue = control._formValues?.tipoCambio;
      if (currentValue !== '0' && currentValue !== 0) {
        setValue('tipoCambio', String(0), {
          shouldValidate: true,
          shouldDirty: true,
        });
      }
    } else {
      setLockCurrency(false);
    }
  }, [currencyIso]);
  

  return (
    <CustomModal open={open} onClose={onClose} width="1000px">
				<h3 className="font-medium text-xl text-blue-400 lg:text-3xl">Tasación</h3>
          <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>

            <CustomInput 
                name='tasadorName'
                hasValidation
                label='Tasador'
                variant='secondary'
                control={control}
                width='100%'
                placeholder='Digite'
            />

            <div className='text-blue-400'>
                <span className='text-xs mb-2 block'>
                  Fecha de Tasación
                </span>
                <CustomDatePicker
                    name="tasacionDate"
                    control={control}
                    width='100%'
                    label=""
                />
            </div>

            <CustomInput
                name='valueMarket'
                hasValidation
                label='Valor Comercial'
                variant='secondary'
                control={control}
                width='100%'
                placeholder='Digite el valor de mercado'
                type='number'
                currencySymbol={currencySymbol}
            />

            <div className='text-blue-400'>
                <span className='text-xs mb-2 block'>
                  Fecha de vencimiento de Tasación
                </span>
                <CustomDatePicker
                    name="vencimientoTasacionDate"
                    control={control}
                    width='100%'
                    label=""
                    minDate={tasacionDate}
                />
            </div>

            <CustomInput
                name='valorRemate'
                hasValidation
                label='Valor de Realización Inmediata'
                variant='secondary'
                control={control}
                width='100%'
                placeholder='Digite el valor de remate'
                type='number'
                currencySymbol={currencySymbol}
            />

            <CustomInput
                name='tipoCambio'
                hasValidation
                label='Tipo de cambio'
                variant='secondary'
                control={control}
                width='100%'
                placeholder='Digite el tipo de cambio'
                type='number'
                disabled={lockCurrency}
                currencySymbol={currencySymbol}
            />

            <CustomInput
                name='partidaRegistral'
                hasValidation
                label='Partida Registral'
                variant='secondary'
                control={control}
                width='100%'
                placeholder='Digite la partida registral'
            />

          </div>

          <div className="mt-6">
            <SimpleDropzone
              onClose={onClose}
              onFileSelect={(files) => setSelectedFiles(files)}
              maxFiles={5}
              typeFile="pdf"
              defaultValue={appraisalDocuments ?? []}
            />
          </div>
          

          <div className='grid grid-cols-1 gap-y-2 lg:gap-x-6 lg:grid-cols-2 mt-6'>
            <CustomButton
              variant='outline'
              onClick={onClose}>
              Cancelar
            </CustomButton>
            <CustomButton
              variant="primary"
              onClick={handleSave}
              disabled={!isValid}
            >
              Registrar
            </CustomButton>
          </div>
    </CustomModal>
  );
};