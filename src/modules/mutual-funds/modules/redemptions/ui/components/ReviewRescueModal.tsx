import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomTextarea } from "@ui/Atoms/CustomTextarea/CustomTextarea";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { IRescueDetail } from "../../interfaces/redemptions.interface";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

interface ReviewRescueModalProps {
  open: boolean;
  reviewCode: number;
  reviewData: IRescueDetail | null;
  reviewObservation: string;
  canOperate: boolean;
  onClose: () => void;
  onChangeObservation: (value: string) => void;
  onUpdateStatus: (codigoRescate: number, status: number, observation?: string) => void;
}

const renderDetailRow = (label: string, value: string | number) => (
  <div className='grid grid-cols-[130px,minmax(0,1fr)] gap-x-4 items-start'>
    <span className='text-sm text-gray-500'>{label}</span>
    <span className='text-sm text-blue-400 break-words leading-6'>{value || "-"}</span>
  </div>
);

const getRepresentativeName = (representative: any) => {
  return representative?.nombreCompleto ?? representative?.nombre ?? representative?.descripcion ?? representative?.apoderado ?? "-";
};

const getRepresentativeDocType = (representative: any) => {
  return representative?.tipoDocNombre ?? representative?.tipoDoc ?? representative?.descTipoDoc ?? "-";
};

const getRepresentativeDocNumber = (representative: any) => {
  return representative?.numDoc ?? representative?.nroDoc ?? representative?.numeroDocumento ?? representative?.documento ?? "-";
};

export const ReviewRescueModal = ({
  open,
  reviewCode,
  reviewData,
  reviewObservation,
  canOperate,
  onClose,
  onChangeObservation,
  onUpdateStatus,
}: ReviewRescueModalProps) => {
  const { control, watch, setValue } = useForm<{ observation: string }>({
    defaultValues: { observation: reviewObservation },
  });

  const observation = watch("observation");

  useEffect(() => {
    setValue("observation", reviewObservation ?? "");
  }, [reviewObservation, setValue]);

  useEffect(() => {
    onChangeObservation(observation ?? "");
  }, [observation, onChangeObservation]);

  return (
    <CustomModal open={open} onClose={onClose} width='900px' className='p-4'>
      <div className='bg-blue-300 text-white rounded-[6px] px-6 py-4 text-3xl font-medium'>
        Solicitud de rescate nro: {reviewCode}
      </div>

      {!reviewData && <div className='py-6'>Cargando...</div>}

      {reviewData && (
        <div className='mt-4 rounded-[8px] border border-gray-100 px-4 py-4 max-h-[72vh] overflow-auto space-y-4'>
          {renderDetailRow("Fondo Mutuo:", reviewData.fondo)}

          <div className='border-t border-gray-100 pt-4 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3'>
            {renderDetailRow("Partícipe:", reviewData.participeDescripcion)}
            {renderDetailRow("Codigo SAF:", reviewData.codigoParticipe)}
          </div>

          {(reviewData.personaJuridica?.razonSocial || reviewData.personaJuridica?.nombreComercial || reviewData.personaJuridica?.ruc || (reviewData.personaJuridica?.listaApoderados?.length ?? 0) > 0) && (
            <div className='border-t border-gray-100 pt-4 space-y-3'>
              {reviewData.personaJuridica?.razonSocial && renderDetailRow("Denominación o Razón Social:", reviewData.personaJuridica.razonSocial)}
              {reviewData.personaJuridica?.nombreComercial && renderDetailRow("Nombre Comercial:", reviewData.personaJuridica.nombreComercial)}
              {reviewData.personaJuridica?.ruc && renderDetailRow("R.U.C:", reviewData.personaJuridica.ruc)}

              {(reviewData.personaJuridica?.listaApoderados ?? []).map((representative: any, index: number) => (
                <div key={index} className='grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2'>
                  <div className='md:col-span-2'>
                    {renderDetailRow(`Apoderado ${index + 1}:`, getRepresentativeName(representative))}
                  </div>
                  {renderDetailRow("Tipo Doc:", getRepresentativeDocType(representative))}
                  {renderDetailRow("Nro Doc:", getRepresentativeDocNumber(representative))}
                </div>
              ))}
            </div>
          )}

          <div className='border-t border-gray-100 pt-4 space-y-3'>
            {renderDetailRow("Tipo de rescate:", reviewData.tipoRescateNombre)}
            {Number(reviewData.tipoRescate) > 1 && renderDetailRow("Cantidad:", reviewData.cantidad)}
          </div>

          <div className='border-t border-gray-100 pt-4 space-y-3'>
            {renderDetailRow("Nro. de Cuenta:", reviewData.bancoCC)}
            {renderDetailRow("Banco:", reviewData.bancoNombre)}
            {renderDetailRow("Moneda:", reviewData.moneda === 1 ? "Soles" : "Dólares")}
            {renderDetailRow("CCI:", reviewData.bancoCCI)}
          </div>

          <div className='border-t border-gray-100 pt-4 space-y-3'>
            {renderDetailRow("Fecha de ejecución:", reviewData.fechaEjecucion)}
            {renderDetailRow("Estado de operación:", reviewData.estado2Nombre)}
            {reviewData.estado3 > 5 && renderDetailRow("Estado de confirmación:", reviewData.estado3Nombre)}
            {reviewData.observaciones && renderDetailRow("Observaciones:", reviewData.observaciones)}
          </div>

          {(reviewData.estado2 === 2 && canOperate) && (
            <div className='border-t border-gray-100 pt-4 space-y-3'>
              <CustomTextarea
                control={control}
                name='observation'
                label='Observación (para observar)'
                width='100%'
                classNameContainer='!min-h-[100px]'
                classNameTextarea='min-h-[80px]'
              />
              <div className='flex flex-wrap gap-2'>
                <CustomButton sizes='sm' type='button' onClick={() => onUpdateStatus(reviewCode, 3, "")}>Aprobar</CustomButton>
                <CustomButton variant='outline' sizes='sm' type='button' onClick={() => onUpdateStatus(reviewCode, 4, reviewObservation)}>Observar</CustomButton>
                <CustomButton variant='danger' sizes='sm' type='button' onClick={() => onUpdateStatus(reviewCode, 5, "Rechazado operaciones")}>Rechazar</CustomButton>
              </div>
            </div>
          )}
        </div>
      )}

      <div className='flex justify-end mt-4'>
        <CustomButton variant='outline' sizes='sm' type='button' onClick={onClose}>Cerrar</CustomButton>
      </div>
    </CustomModal>
  );
};
