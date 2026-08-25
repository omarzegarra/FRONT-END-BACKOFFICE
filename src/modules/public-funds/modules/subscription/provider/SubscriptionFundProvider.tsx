import { createContext, useContext, useEffect, useState } from "react";
import { useModal } from "@global/hooks/useModal";
import { IModals } from "@global/interface/modals.interface";
import { IPlacementType, IPublicFundSubscriptionFormat, Perfil } from "../../../interfaces/public-funds.interface";
import { useSearchParams } from "next/navigation";

interface SubscriptionFundContextType {
    placementType: IPlacementType | null;
    setPlacementType: (t: IPlacementType) => void;
    investmentRequest: IPublicFundSubscriptionFormat;
    modalCancelRequest: IModals;
    modalUploadSignedDoc: IModals;
    openModalCancelRequest: (req: IPublicFundSubscriptionFormat) => void;
    openModalUploadSignedDoc: (req: IPublicFundSubscriptionFormat) => void;
    modalShowSignedDoc: IModals;
    openShowSignedDoc: (req: IPublicFundSubscriptionFormat) => void;
    modalInvestmentInfo: IModals;
    openModalInvestmentInfo: (req: IPublicFundSubscriptionFormat) => void;
    modalShowCertificate: IModals;
    openModalShowCertificate: (req: IPublicFundSubscriptionFormat) => void;
    perfil: Perfil;
}

const SubscriptionFundContext = createContext<SubscriptionFundContextType | null>(
    null,
);

export const SubscriptionFundProvider = ({
    children,
    perfil
}: {
    children: React.ReactNode;
    perfil: Perfil;
}) => {
    const searchParams = useSearchParams();

    const [investmentRequest, setInvestmentRequest] = useState<IPublicFundSubscriptionFormat>(null);
    const [placementType, setPlacementType] = useState<IPlacementType | null>("P");

    const modalCancelRequest = useModal();
    const modalUploadSignedDoc = useModal();
    const modalShowSignedDoc = useModal();
    const modalInvestmentInfo = useModal();
    const modalShowCertificate = useModal();

    const openModalCancelRequest = (req: IPublicFundSubscriptionFormat) => {
        setInvestmentRequest(req);
        modalCancelRequest.openModal();
    }

    const closeModalCancelRequest = () => {
        setInvestmentRequest(null);
        modalCancelRequest.closeModal()
    }

    const openModalUploadSignedDoc = (req: IPublicFundSubscriptionFormat) => {
        setInvestmentRequest(req);
        modalUploadSignedDoc.openModal();
    }

    const closeModalUploadSignedDoc = () => {
        setInvestmentRequest(null);
        modalUploadSignedDoc.closeModal()
    }

    const openShowSignedDoc = (req: IPublicFundSubscriptionFormat) => {
        setInvestmentRequest(req);
        modalShowSignedDoc.openModal();
    }

    const closeShowSignedDoc = () => {
        setInvestmentRequest(null);
        modalShowSignedDoc.closeModal()
    }

    const openModalInvestmentInfo = (req: IPublicFundSubscriptionFormat) => {
        setInvestmentRequest(req);
        modalInvestmentInfo.openModal();
    }

    const closeModalInvestmentInfo = () => {
        setInvestmentRequest(null);
        modalInvestmentInfo.closeModal()
    }

    const openModalShowCertificate = (req: IPublicFundSubscriptionFormat) => {
        setInvestmentRequest(req);
        modalShowCertificate.openModal();
    }

    const closeModalShowCertificate = () => {
        setInvestmentRequest(null);
        modalShowCertificate.closeModal()
    }

    useEffect(() => {
        if(!searchParams) return 
        const pType = (searchParams.get("placementType") || "P") as IPlacementType;
        setPlacementType(pType)
    }, [searchParams])

    return (
        <SubscriptionFundContext.Provider
            value={{
                placementType,
                setPlacementType,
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
                perfil
            }}
        >
            {children}
        </SubscriptionFundContext.Provider>
    )
}


export const useSubscriptionContext = (): SubscriptionFundContextType => {
    const context = useContext(SubscriptionFundContext);
    if (!context) {
        throw new Error(
            'useRegisterApplication must be used within a RegisterOrdersProvider',
        );
    }
    return context;
}