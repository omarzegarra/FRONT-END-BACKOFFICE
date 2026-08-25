import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomTextarea } from "@ui/Atoms/CustomTextarea/CustomTextarea";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

interface ViewerData {
  codigo: number;
  url: string;
  ext: string;
  estado2: number;
  estado3: number;
  documentoFlag: number;
}

interface ViewerRescueModalProps {
  open: boolean;
  viewerData: ViewerData;
  viewerObservation: string;
  showViewerObservation: boolean;
  canLegal: boolean;
  onClose: () => void;
  onSetObservationVisible: (visible: boolean) => void;
  onChangeObservation: (value: string) => void;
  onUpdateStatus: (codigoRescate: number, status: number, observation?: string) => void;
}

export const ViewerRescueModal = ({
  open,
  viewerData,
  viewerObservation,
  showViewerObservation,
  canLegal,
  onClose,
  onSetObservationVisible,
  onChangeObservation,
  onUpdateStatus,
}: ViewerRescueModalProps) => {
  const { control, watch, setValue } = useForm<{ observation: string }>({
    defaultValues: { observation: viewerObservation },
  });

  const observation = watch("observation");

  useEffect(() => {
    setValue("observation", viewerObservation ?? "");
  }, [viewerObservation, setValue]);

  useEffect(() => {
    onChangeObservation(observation ?? "");
  }, [observation, onChangeObservation]);

  return (
    <CustomModal open={open} onClose={onClose} width='1080px' className='p-6'>
      <h3 className='text-2xl font-bold text-blue-400 mb-4'>Examinar documento rescate #{viewerData.codigo}</h3>
      <div className='py-2'>
        {(["jpg", "jpeg", "png"].includes(viewerData.ext.toLowerCase())) ? (
          <img src={viewerData.url} alt='Documento rescate' className='w-full max-h-[70vh] object-contain' />
        ) : (
          <iframe
            src={viewerData.url}
            className='w-full h-[70vh] border border-gray-100 rounded-[10px]'
            title='Documento rescate'
          />
        )}
      </div>

      {(viewerData.estado2 === 3 && viewerData.estado3 !== 6 && [1, 2].includes(viewerData.documentoFlag) && canLegal) && (
        <div className='space-y-3 pt-3'>
          {showViewerObservation && (
            <CustomTextarea
              control={control}
              name='observation'
              placeholder='Observaciones'
              width='100%'
              classNameContainer='!min-h-[100px]'
              classNameTextarea='min-h-[80px]'
            />
          )}
          <div className='flex flex-wrap gap-2 justify-end'>
            <CustomButton sizes='sm' type='button' onClick={() => onUpdateStatus(viewerData.codigo, 6, "")}>Confirmar</CustomButton>
            {!showViewerObservation && (
              <CustomButton variant='outline' sizes='sm' type='button' onClick={() => onSetObservationVisible(true)}>Observar</CustomButton>
            )}
            {showViewerObservation && (
              <CustomButton variant='outline' sizes='sm' type='button' onClick={() => onUpdateStatus(viewerData.codigo, 7, viewerObservation)}>
                Devolver
              </CustomButton>
            )}
          </div>
        </div>
      )}

      <div className='flex justify-end mt-4'>
        <CustomButton variant='outline' sizes='sm' type='button' onClick={onClose}>Cerrar</CustomButton>
      </div>
    </CustomModal>
  );
};
