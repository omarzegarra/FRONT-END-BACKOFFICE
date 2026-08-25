import { CustomModal } from "@ui/CustomModal/CustomModal";
import { CreateAppraisalBody } from "../../interface/asset-management.interface";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { useModalRegularizacion } from "./useModalRegularizacion";
import { CustomCheckUpload } from "@ui/Atoms/CustomCheckUpload/CustomCheckUpload";
import { AssetManagementSchemaType } from "../../schemas/new-register.schema";
import { PencilEditIcon } from "@global/icons";
import { useEffect, useState } from "react";
import { ModalAddSeguro } from "../ModalAddSeguro/ModalAddSeguro";

type ModalRegularizacionProps = {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  setAppraisalData?: (data: CreateAppraisalBody) => void;
  setAppraisalDocuments?: (files: File[]) => void;
  assetId?: string;
  mode?: 'standalone' | 'parent';
  companyCode: number;
  documentoInicial?: boolean;
};

export const ModalRegularizacion = ({
  open,
  onClose,
  setAppraisalData,
  setAppraisalDocuments,
  assetId,
  mode = 'parent',
  companyCode,
  onSuccess,
  documentoInicial = false,
}: ModalRegularizacionProps) => {
  const [showSeguroModal, setShowSeguroModal] = useState(false);
  const {
    control,
    handleSave,
    isValid,
    setSeguroData,
		setSeguroDocuments,
    reset,
    seguroData,
		seguroDocuments,
  } = useModalRegularizacion(
    onClose, companyCode, setAppraisalData, setAppraisalDocuments, mode, assetId, onSuccess
  );

  useEffect(() => {
    if (!open) {
      reset();
    }
  }, [open, reset]);

  return (
    <CustomModal open={open} onClose={onClose} width="1000px">
                <h3 className="font-medium text-xl text-blue-400 lg:text-3xl">Regularizar Documentos</h3>

            <div className="space-y-3">

                { !documentoInicial && (
                  <CustomCheckUpload<AssetManagementSchemaType>
                    control={control}
                    nameCheck="registryRecordCheck"
                    nameFile="registryRecordFile"
                    label="Documento Inicial"
                    labelButton="Subir archivo"
                    labelSecondButton="Remover"
                    hint="(Opcional)"
                    accept=".pdf, .xlsx"
                    messageType
                  />
                ) }
            
                <CustomCheckUpload<AssetManagementSchemaType>
                    control={control}
                    nameCheck="accountingCertCheck"
                    nameFile="accountingCertFile"
                    label="Certificado Contable"
                    labelButton="Subir archivo"
                    labelSecondButton="Remover"
                    hint="(Opcional)"
                    accept='.pdf, .xlsx'
                    messageType={true}
                />
            
                <CustomCheckUpload<AssetManagementSchemaType>
                    control={control}
                    nameCheck="literalCopyCheck"
                    nameFile="literalCopyFile"
                    label="Copia Literal"
                    labelButton="Subir archivo"
                    labelSecondButton="Remover"
                    hint="(Opcional)"
                    accept='.pdf, .xlsx'
                    messageType={true}
                />
                <CustomCheckUpload<AssetManagementSchemaType> 
                  control={control}
                  nameCheck="polizaSeguroCheck"
                  nameFile="polizaSeguroFile"
                  label="Póliza de Seguro"
                  labelButton="Registrar"
                  labelSecondButton="Editar" 
                  hint="(Opcional)"
                  useCustomAction
                  onPrimaryAction={() => setShowSeguroModal(true)}
                  onSecondaryAction={() => {
                    setShowSeguroModal(true);
                  }}
                  iconUpload={[]}
                  iconSecondButton={<PencilEditIcon className="w-4 h-4" />}
                  hidePrimary={!!seguroData}
  						    alwaysShowSecondary={!!seguroData}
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
          {showSeguroModal && (
            <ModalAddSeguro
              open={showSeguroModal}
              onClose={() => setShowSeguroModal(false)}
              setSeguroData={setSeguroData}
              setSeguroDocuments={setSeguroDocuments}
              mode='parent'
              companyCode={companyCode}
              seguroData={seguroData}
              seguroDocuments={seguroDocuments}
            />
          )}
    </CustomModal>
  );
};