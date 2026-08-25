import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { CustomFilesInput } from "@ui/Atoms/CustomFilesInput";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

interface UploadSignedRescueModalProps {
  open: boolean;
  uploadCode: number;
  onClose: () => void;
  onFileChange: (file: File | null) => void;
  onSave: () => void;
}

export const UploadSignedRescueModal = ({
  open,
  uploadCode,
  onClose,
  onFileChange,
  onSave,
}: UploadSignedRescueModalProps) => {
  const { control, watch, reset } = useForm<{ files: File[] }>({
    defaultValues: { files: [] },
  });

  const files = watch("files");

  useEffect(() => {
    onFileChange(files?.[0] ?? null);
  }, [files, onFileChange]);

  useEffect(() => {
    if (!open) {
      reset({ files: [] });
    }
  }, [open, reset]);

  return (
    <CustomModal open={open} onClose={onClose} width='620px' className='p-6'>
      <h3 className='text-2xl font-bold text-blue-400 mb-4'>Subir documento firmado - rescate #{uploadCode}</h3>
      <div className='py-4'>
        <CustomFilesInput
          name='files'
          control={control}
          classNameContainer='w-full'
          classNameFiles='max-w-full'
        />
      </div>
      <div className='flex justify-end gap-3'>
        <CustomButton variant='outline' sizes='sm' type='button' onClick={onClose}>Cancelar</CustomButton>
        <CustomButton variant='primary' sizes='sm' type='button' onClick={onSave}>Guardar archivo</CustomButton>
      </div>
    </CustomModal>
  );
};
