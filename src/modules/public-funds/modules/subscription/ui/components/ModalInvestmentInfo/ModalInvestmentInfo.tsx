import { CustomModal } from '@ui/CustomModal/CustomModal';
import { useModalInvestmentInfo } from './useModalInvestmentInfo';
import { Skeleton, Table, TableBody, TableContainer, TableHead, TableRow } from '@mui/material';
import { currencyFormat2 } from '@global/utils/currencyFormat';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { RowSubscriptionDeposits } from './RowSubscriptionDeposits';
import { PLACEMENT_TYPE, TABLE_DEPOSITS_COLUMNS } from 'modules/public-funds/const';
import { ActionButtons } from './ActionButtons';
import { useSubscriptionContext } from '../../../provider/SubscriptionFundProvider';
import { Perfiles } from 'modules/public-funds/interfaces/public-funds.interface';
import { useModal } from '@global/hooks/useModal';
import { ModalReturnSubscription } from './ModalReturnSubscription';

interface IModalInvestmentInfo {
    isOpen: boolean;
    onClose: () => void;
}

export const ModalInvestmentInfo = ({
    isOpen,
    onClose,
}: IModalInvestmentInfo) => {
    const { subDetails, deposits, importe, isFetchingInfo } = useModalInvestmentInfo();
    const { perfil, placementType } = useSubscriptionContext();
    const isAproveTreasuryEnabled = subDetails.estadoSuscripcion === '3' && perfil == Perfiles.TESORERIA;
    const returnSubscriptionModal = useModal();
    return (
        <>
            {
                returnSubscriptionModal.open && (
                    <ModalReturnSubscription
                        onCloseModalInvesmentInfo={onClose}
                        isOpen={returnSubscriptionModal.open}
                        onClose={returnSubscriptionModal.closeModal}
                    />
                )
            }
            <CustomModal
                onClose={onClose}
                open={isOpen}
                width='850px'
            >
                {isFetchingInfo ? (
                    <Skeleton
                        variant='rectangular'
                        height={350}
                        width={"full"}
                    />
                ) :
                    (
                        <div className='flex flex-col items-center gap-4 text-blue-400 mt-8 px-4'>
                            <h1 className='font-bold text-2xl text-left w-full'>Detalle</h1>
                            <h3 className='font-medium text-xl text-left w-full'>
                                Información de la inversión
                            </h3>
                            <div className="rounded-2xl border border-zinc-400 border-opacity-50 w-full py-4 px-3 space-y-8">
                                <div className='space-y-2'>
                                    <div className="grid grid-cols-[10rem,auto] gap-x-2 items-center">
                                        <span className="font-medium">Fondo de Inversión:</span>
                                        <span className="font-thin">{subDetails.nombreFondo}</span>
                                    </div>
                                    <div className="grid grid-cols-[10rem,auto] gap-x-2 items-center">
                                        <span className="font-medium">Participe:</span>
                                        <span className="font-thin">{subDetails.nombreParticipe}</span>
                                    </div>
                                </div>
                                <div className='grid grid-cols-2 gap-x-8 gap-y-4'>
                                    <div className="grid grid-cols-[10rem,auto] gap-x-2 items-center">
                                        <span className="font-medium">Tipo doc.:</span>
                                        <span className="font-thin">{subDetails.descTipoDocParticipe}</span>
                                    </div>
                                    <div className="grid grid-cols-[12rem,auto] gap-x-2 items-center">
                                        <span className="font-medium">Nro doc.:</span>
                                        <span className="font-thin">{subDetails.numDocParticipe}</span>
                                    </div>

                                    <div className="grid grid-cols-[10rem,auto] gap-x-2 items-center">
                                        <span className="font-medium">Inversión:</span>
                                        <span className="font-thin">{currencyFormat2(subDetails.importeSuscripcion, 2, 4)} {subDetails.descMonedaSuscripcion}</span>
                                    </div>
                                    <div className="grid grid-cols-[12rem,auto] gap-x-2 items-center">
                                        <span className="font-medium">Fecha de inversión:</span>
                                        <span className="font-thin">{subDetails.fechaInversion}</span>
                                    </div>

                                    <div className="grid grid-cols-[10rem,auto] gap-x-2 items-center">
                                        <span className="font-medium">Estado:</span>
                                        <span className="font-thin">{subDetails.descEstSuscripcion}</span>
                                    </div>
                                    <div className="grid grid-cols-[12rem,auto] gap-x-2 items-center">
                                        <span className="font-medium">Cant. cuota:</span>
                                        <span className="font-thin">{subDetails.cantCuotas}</span>
                                    </div>

                                    <div className="grid grid-cols-[10rem,auto] gap-x-2 items-center">
                                        <span className="font-medium">Observaciones:</span>
                                        <span className="font-thin">{subDetails.observaciones}</span>
                                    </div>
                                    <div className="grid grid-cols-[12rem,auto] gap-x-2 items-center">
                                        <span className="font-medium">Valor cuota:</span>
                                        <span className="font-thin">{currencyFormat2(subDetails.valorCuota, 2, 4)}</span>
                                    </div>

                                    <div className="grid grid-cols-[10rem,auto] gap-x-2 items-center">
                                        <span className="font-medium">Comisiones de {placementType == PLACEMENT_TYPE.propio ? "colocación" : "intermediación"}:</span>
                                        <span className="font-thin">{currencyFormat2(subDetails.comisionesIntermediacion, 2, 4)}</span>
                                    </div>
                                    <div className="grid grid-cols-[12rem,auto] gap-x-2 items-center">
                                        <span className="font-medium">Importe a Depositar:</span>
                                        <span className="font-thin">{currencyFormat2(importe.importeTotal, 2, 4)}</span>
                                    </div>
                                </div>

                            </div>

                            {deposits.length > 0 && (
                                <TableContainer
                                    sx={{
                                        paddingBottom: "0px",
                                        overflow: "auto",
                                        position: "relative",
                                        height: "auto",
                                        "&::-webkit-scrollbar": {
                                            height: "18px",
                                        },
                                        "&::-webkit-scrollbar-track": {
                                            background: "#74C947",
                                            borderRadius: "10px",
                                            height: "18px",
                                        },
                                        "&::-webkit-scrollbar-thumb": {
                                            background: "#FFFFFF",
                                            borderRadius: "10px",
                                            border: "2px solid transparent",
                                            backgroundClip: "content-box",
                                        },
                                    }}
                                >
                                    <colgroup>
                                        <col style={{ width: '25%' }} />
                                        <col style={{ width: '25%' }} />
                                        <col style={{ width: '20%' }} />
                                        <col style={{ width: '15%' }} />
                                        <col style={{ width: '15%' }} />
                                    </colgroup>
                                    <Table className="table-fixed w-full border border-[#E7E8EB]">
                                        <TableHead>
                                            <TableRow>
                                                {TABLE_DEPOSITS_COLUMNS.map((col) => (
                                                    <CustomTableCell
                                                        align='center'
                                                        key={col.id}>
                                                        {col.label}
                                                    </CustomTableCell>
                                                ))}
                                            </TableRow>
                                        </TableHead>
                                        <TableBody className="bg-white"
                                            style={{
                                                height: "auto",
                                                position: "relative",
                                            }}>
                                            {deposits.map((deposit, key) => {

                                                return (
                                                    <TableRow
                                                        key={key}
                                                        style={{
                                                            width: '100%',
                                                            backgroundColor: '#FFF'
                                                        }}>
                                                        <RowSubscriptionDeposits
                                                            deposit={deposit}
                                                        />
                                                    </TableRow>
                                                );
                                            })}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            )}

                            {
                                isAproveTreasuryEnabled && (
                                    <ActionButtons
                                        openReturnInvestmentModal={returnSubscriptionModal.openModal}
                                        closeModalInvestmentInfo={onClose}
                                    />
                                )
                            }
                        </div>
                    )}
            </CustomModal>
        </>
    );
};
