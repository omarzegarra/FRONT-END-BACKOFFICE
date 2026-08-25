import { DownloadIcon } from '@global/icons/DownloadIcon';
import { BoxDropzone } from '@ui/BoxDropzone/ui/BoxDropzone'
import React from 'react'

interface Props {
  onClose: () => void;
  handleUpload?: (file: File[]) => Promise<void>;
  handleDownloadTemplate: (e:React.MouseEvent<HTMLButtonElement>) => void
  isPending?: boolean;
}

export const ModalMassiveFirstStep = ({onClose, handleUpload, isPending, handleDownloadTemplate}: Props) => {
  
  return (
     <BoxDropzone
          nextStep={handleUpload}
            onClose={onClose}
            maxFiles={1}
            typeFile="xlsx"
            simulateUpload={false}
            isPending={isPending}
            additionalActions={
              <button
                onClick={handleDownloadTemplate}
              
                className="btn-white-blue mt-2 inline-flex cursor-pointer items-center gap-2 z-40"
              >
                <DownloadIcon className="text-base" fill="#1164E7" /> Descargar
                plantilla
              </button>
            }
          />
  )
}
