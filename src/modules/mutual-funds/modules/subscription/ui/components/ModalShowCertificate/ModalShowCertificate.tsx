import { CustomModal } from '@ui/CustomModal/CustomModal';
import { useModalShowCertificate } from './useModalShowCertificate';
import { Skeleton } from '@mui/material';
import { CertificateRow } from './CertificateRow';

interface IModalShowCertificate {
    isOpen: boolean;
    onClose: () => void;
}

export const ModalShowCertificate = ({
    isOpen,
    onClose,
}: IModalShowCertificate) => {
    const { certificates, isFetchingCertificates } = useModalShowCertificate();
    return (
        <CustomModal
            onClose={onClose}
            open={isOpen}>
            {
                isFetchingCertificates ? (
                    <Skeleton
                        variant='rectangular'
                        height={200}
                    />
                ) : (
                    <div className='flex flex-col items-center gap-4 text-blue-400 mt-8'>
                        <h3 className='font-bold text-xl text-center'>
                            {`Se encontraron ${certificates.length} certificados asociados al registro`}
                        </h3>
                        <div className='grid grid-cols-1 gap-y-4 w-full my-4 px-8'>
                            {
                                certificates.map((certificate, i) => (
                                    <CertificateRow certificado={certificate} index={i + 1} key={i}/>
                                ))
                            }
                        </div>
                    </div>
                )
            }

        </CustomModal>
    );
};