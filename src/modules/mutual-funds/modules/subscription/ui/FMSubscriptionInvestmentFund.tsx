import { useFMSubscriptionContext } from "../provider/FMSubscriptionFundProvider";
import { FilterRegisterSubscription } from "./components/HeaderFMSubscriptionFund/FilterRegisterSubscription";
import { ModalCancelRequest } from "./components/ModalCancelRequest/ModalCancelRequest";
import { ModalInvestmentInfo } from "./components/ModalInvestmentInfo/ModalInvestmentInfo";
import { ModalShowCertificate } from "./components/ModalShowCertificate/ModalShowCertificate";
import { ModalShowSignedDoc } from "./components/ModalShowSignedDoc/ModalShowSignedDoc";
import { ModalUploadSignedDoc } from "./components/ModalUploadSignedDoc/ModalUploadSignedDoc";
import { ModalDigitalSubscription } from "./components/ModalDigitalSubscription/ModalDigitalSubscription";
import { TableInvestmentRequest } from "./components/TableRegisterRequest/TableInvestmentRequest";


export const FMSubscriptionInvestmentFund = () => {

  const {
    modalCancelRequest,
    modalUploadSignedDoc,
    modalShowSignedDoc,
    modalInvestmentInfo,
    modalShowCertificate,
    modalDigitalSubscription
  } = useFMSubscriptionContext();

  return (
    <>
      {
        modalShowCertificate.open && (
          <ModalShowCertificate
            isOpen={modalShowCertificate.open}
            onClose={modalShowCertificate.closeModal}
          />
        )
      }
      {
        modalCancelRequest.open && (
          <ModalCancelRequest
            isOpen={modalCancelRequest.open}
            onClose={modalCancelRequest.closeModal}
          />
        )
      }
      {
        modalUploadSignedDoc.open && (
          <ModalUploadSignedDoc
            isOpen={modalUploadSignedDoc.open}
            onClose={modalUploadSignedDoc.closeModal}
          />
        )
      }
      {
        modalShowSignedDoc.open && (
          <ModalShowSignedDoc />
        )
      }
      {
        modalInvestmentInfo.open && (
          <ModalInvestmentInfo
            isOpen={modalInvestmentInfo.open}
            onClose={modalInvestmentInfo.closeModal}
          />
        )
      }
      {
        modalDigitalSubscription.open && (
          <ModalDigitalSubscription
            isOpen={modalDigitalSubscription.open}
            onClose={modalDigitalSubscription.closeModal}
          />
        )
      }
      <div className='flex flex-col gap-8'>
        <FilterRegisterSubscription />
        <TableInvestmentRequest />
      </div>
    </>
  );
}