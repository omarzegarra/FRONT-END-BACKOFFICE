import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { SimpleDropzone } from "@ui/BoxDropzone/ui/SimpleDropzone";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useModalAddSeguro } from "./useModalAddSeguro";
import { CreateSeguroBody } from "../../interface/asset-management.interface";
import { useEffect } from "react";

type ModalAddSeguroProps = {
  open: boolean;
  onClose: () => void;
  setSeguroData?: (data: CreateSeguroBody) => void;
  setSeguroDocuments?: (files: File[]) => void;
  assetId?: string;
  mode?: 'standalone' | 'parent';
  companyCode: number;

  seguroData?: CreateSeguroBody;
  seguroDocuments?: File[];
  defaultValue?: File[];
};

export const ModalAddSeguro = ({
  open,
  onClose,
  setSeguroData,
  setSeguroDocuments,
  assetId,
  mode = 'parent',
  companyCode,

  seguroData,
  seguroDocuments,
  defaultValue = [],
}: ModalAddSeguroProps) => {
  const {
    control,
    handleSave,
    isValid,
    reset,
    setSelectedFiles,
  } = useModalAddSeguro(
    onClose, companyCode, setSeguroData, setSeguroDocuments, mode, assetId
  );

  useEffect(() => {
    if (!open) return;

    if (seguroData) {
      reset({
        securityCompany: seguroData.securityCompany ?? "",
        numberPoliza: seguroData.numberPoliza ?? "",
        startDate: seguroData.startDate ?? null,
        endDate: seguroData.endDate ?? null,
      });
      setSelectedFiles(seguroDocuments ?? []);
    } else {
      reset();
      setSelectedFiles([]);
    }
  }, [open, seguroData, seguroDocuments]);

  console.log("Default Value for Dropzone:", seguroData, defaultValue, seguroDocuments);

  return (
    <CustomModal open={open} onClose={onClose} width="1000px">
      <h3 className="font-medium text-xl text-blue-400 lg:text-3xl">Póliza de Seguro</h3>
      <div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>

        <CustomInput 
            name='securityCompany'
            hasValidation
            label='Empresa Aseguradora'
            variant='secondary'
            control={control}
            width='100%'
            placeholder='Digite la empresa aseguradora'
        />

        <CustomInput
            name='numberPoliza'
            hasValidation
            label='Número de Póliza'
            variant='secondary'
            control={control}
            width='100%'
            placeholder='Digite el número de póliza'
        />

        <div className='text-blue-400'>
            <span className='text-xs mb-2 block'>
              Fecha de Inicio
            </span>
            <CustomDatePicker
                name="startDate"
                control={control}
                width='100%'
                label=""
                
            />
        </div>

        <div className='text-blue-400'>
            <span className='text-xs mb-2 block'>
              Fecha de Vencimiento
            </span>
            <CustomDatePicker
                name="endDate"
                control={control}
                width='100%'
                label=""
                
            />
        </div>

      </div>
      <div className="mt-6">
        <SimpleDropzone
          onClose={onClose}
          onFileSelect={(files) => setSelectedFiles(files)}
          maxFiles={5}
          typeFile="pdf"
          defaultValue={seguroDocuments ?? []}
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