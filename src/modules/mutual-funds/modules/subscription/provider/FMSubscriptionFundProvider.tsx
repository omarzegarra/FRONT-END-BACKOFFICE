import { createContext, useContext, useState } from "react";
import { Perfil } from "modules/mutual-funds/interfaces/mutual-funds.interface";
import { IMutualFundSubscriptionFormat } from "../interfaces/subscription.interface";
import { useSearchParams } from "next/navigation";
import { useModal } from "@global/hooks/useModal";
import { IModals } from "@global/interface/modals.interface";

interface FMSubscriptionFundContextType {
    investmentRequest: IMutualFundSubscriptionFormat;
    modalCancelRequest: IModals;
    modalUploadSignedDoc: IModals;
    openModalCancelRequest: (req: IMutualFundSubscriptionFormat) => void;
    openModalUploadSignedDoc: (req: IMutualFundSubscriptionFormat) => void;
    modalShowSignedDoc: IModals;
    openShowSignedDoc: (req: IMutualFundSubscriptionFormat) => void;
    modalInvestmentInfo: IModals;
    openModalInvestmentInfo: (req: IMutualFundSubscriptionFormat) => void;
    modalShowCertificate: IModals;
    openModalShowCertificate: (req: IMutualFundSubscriptionFormat) => void;
    modalDigitalSubscription: IModals;
    openModalDigitalSubscription: (req: IMutualFundSubscriptionFormat) => void;
    perfil: Perfil;
}

const FMSubscriptionFundContext = createContext<FMSubscriptionFundContextType | null>(
    null,
);

export const FMSubscriptionFundProvider = ({
    children,
    perfil
}: {
    children: React.ReactNode;
    perfil: Perfil;
}) => {
    const [investmentRequest, setInvestmentRequest] = useState<IMutualFundSubscriptionFormat>(null);

    const modalCancelRequest = useModal();
    const modalUploadSignedDoc = useModal();
    const modalShowSignedDoc = useModal();
    const modalInvestmentInfo = useModal();
    const modalShowCertificate = useModal();
    const modalDigitalSubscription = useModal();

    const openModalCancelRequest = (req: IMutualFundSubscriptionFormat) => {
        setInvestmentRequest(req);
        modalCancelRequest.openModal();
    }

    const closeModalCancelRequest = () => {
        setInvestmentRequest(null);
        modalCancelRequest.closeModal()
    }

    const openModalUploadSignedDoc = (req: IMutualFundSubscriptionFormat) => {
        setInvestmentRequest(req);
        modalUploadSignedDoc.openModal();
    }

    const closeModalUploadSignedDoc = () => {
        setInvestmentRequest(null);
        modalUploadSignedDoc.closeModal()
    }

    const openShowSignedDoc = (req: IMutualFundSubscriptionFormat) => {
        setInvestmentRequest(req);
        modalShowSignedDoc.openModal();
    }

    const closeShowSignedDoc = () => {
        setInvestmentRequest(null);
        modalShowSignedDoc.closeModal()
    }

    const openModalInvestmentInfo = (req: IMutualFundSubscriptionFormat) => {
        setInvestmentRequest(req);
        modalInvestmentInfo.openModal();
    }

    const closeModalInvestmentInfo = () => {
        setInvestmentRequest(null);
        modalInvestmentInfo.closeModal()
    }

    const openModalShowCertificate = (req: IMutualFundSubscriptionFormat) => {
        setInvestmentRequest(req);
        modalShowCertificate.openModal();
    }

    const closeModalShowCertificate = () => {
        setInvestmentRequest(null);
        modalShowCertificate.closeModal()
    }

    const openModalDigitalSubscription = (req: IMutualFundSubscriptionFormat) => {
        setInvestmentRequest(req);
        modalDigitalSubscription.openModal();
    }

    const closeModalDigitalSubscription = () => {
        setInvestmentRequest(null);
        modalDigitalSubscription.closeModal()
    }

    return (
        <FMSubscriptionFundContext.Provider
            value={{
                investmentRequest,
                modalCancelRequest: {
                    ...modalCancelRequest,
                    closeModal: closeModalCancelRequest
                },
                modalUploadSignedDoc: {
                    ...modalUploadSignedDoc,
                    closeModal: closeModalUploadSignedDoc
                },
                openModalCancelRequest,
                openModalUploadSignedDoc,
                modalShowSignedDoc: {
                    ...modalShowSignedDoc,
                    closeModal: closeShowSignedDoc
                },
                openShowSignedDoc,
                modalInvestmentInfo: {
                    ...modalInvestmentInfo,
                    closeModal: closeModalInvestmentInfo
                },
                openModalInvestmentInfo,
                openModalShowCertificate,
                modalShowCertificate: {
                    ...modalShowCertificate,
                    closeModal: closeModalShowCertificate
                },
                modalDigitalSubscription: {
                    ...modalDigitalSubscription,
                    closeModal: closeModalDigitalSubscription
                },
                openModalDigitalSubscription,
                perfil
            }}
        >
            {children}
        </FMSubscriptionFundContext.Provider>
    )
}


export const useFMSubscriptionContext = (): FMSubscriptionFundContextType => {
    const context = useContext(FMSubscriptionFundContext);
    if (!context) {
        throw new Error(
            'useFMSubscriptionContext must be used within a FMSubscriptionFundProvider',
        );
    }
    return context;
}