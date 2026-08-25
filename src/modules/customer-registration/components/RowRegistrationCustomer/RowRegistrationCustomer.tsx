import {
  DocumentTextIcon,
  EyeIcon,
  FileApproveIcon,
  FileIcon,
  FolderOpenIcon,
  MessageTextIcon,
  PencilEditIcon,
  SmsTrackingIcon,
  CheckIcon
} from "@global/icons";
import { Container, List, ListItem, ListItemText, TableRow, Tooltip, Typography } from "@mui/material";
import { EyeButtonShowModal } from "@ui/Atoms/EyeButtonShowModal";
import { useRowRegistrationCustomer } from "./useRowRegistrationCustomer";
import { ModalRequirements } from "../ModalRequirements/ModalRequirements";
import { FilePreview } from "@ui/Atoms/FilePreview/FilePreview";
import { CustomCheckbox } from "@ui/Atoms/CustomCheckbox/CustomCheckbox";
import { ModalMutualFunds } from "../ModalMutualFunds/ModalMutualFunds";
import { ICustomerDataConsultCard } from "modules/customer-registration/modules/consult-card/interface/customer-data.interface";
import { ModalEdit } from "modules/customer-registration/modules/card-management/components/ModalEdit/ModalEdit";
import { CustomerInformation } from "../CustomerInformation/CustomerInformation";
import { ButtonStatus } from "modules/customer-registration/modules/card-management/components/ButtonStatus";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { IRowVirtualizer } from "@global/interface/row-virtualization.interface";
import { ButtonLinkExtranet } from "../ButtonLinkExtranet";
import { StatusCustomer } from "modules/customer-registration/consts/enum";
import { useTableConsultCartd } from "../TableConsultCartd/useTableConsultCartd";

interface IRowRegistrationCardProps extends IRowVirtualizer {
  customer: ICustomerDataConsultCard;
  module: "operations-management" | "complince-management" | "card-management";
}

export const RowRegistrationCustomer = ({
  customer,
  module,
  virtualRow,
  virtualizer,
}: IRowRegistrationCardProps) => {
  const {
    modalEdit,
    customerInfo,
    requirements,
    handleOpenCustomerInfo,
    handeOpenPdf,
    showPDF,
    fileUrl,
    handleContinueFlow,
    handleSelectCustomers,
    listCustomers,
    handleDocuments,
    handleDocumentsApprove,
    modalMutualFunds,
    investmentFilePDF,
    modalInvestmentFunds,
    handleOpenRequirements,
    handleOpenParticipantSignature,
    handleOpenOfficerSignature,
    handleOpenPlaftRequirements,
    handleOpenEditCavali,
    openModalEditOfficer,
    onGnerateLinkExtranet,
    openObservationPage,
    openModalObservationFiles,
    company,
  } = useRowRegistrationCustomer();

const buildCustomerMessages = (customer: ICustomerDataConsultCard, company?: string): string[] => {
  const messages: string[] = [];

  // Caso: excepción
  if (customer?.hasException === "S") {
    messages.push("Solicita excepción");
  }

  // Caso combinado: firma cliente y RUT
  const faltantes: string[] = [];
  if (!customer?.tieneFirmaCliente) {
    faltantes.push("firma cliente");
  }
  
  // Validar RUT: se excluye empresa 22 (ST) solo si NO requiere RUT
  // Si hasRut es true, significa que requiere RUT y se debe validar
  if (customer?.hasRut && customer?.cavaliCode === 0) {
    faltantes.push("RUT");
  }

  if (faltantes.length > 0) {
    messages.push(`Falta ${faltantes.join(" y ")}`);
  } else {
    // Solo si NO faltan firma cliente ni RUT,
    // recién evaluamos el caso de representante
    if (customer.statusType === "1" && !customer?.tieneFirmaRepresentante) {
      messages.push("Falta firma de representante(s)");
    }
  }

  return messages;
};

const getDetailsStatusMUI = (customer: ICustomerDataConsultCard, company?: string): React.ReactNode => {
  const messages = buildCustomerMessages(customer, company);

  /*if (messages.length === 0) {
    return <Typography variant="body2">✅ Sin observaciones</Typography>;
  }*/
  

  return (
    <List dense disablePadding>
      {messages.map((m, i) => (
        <ListItem key={i} sx={{ p: 0 }}>
          {m === "Solicita excepción" ? (
            <ListItemText
              primary={
                <Typography variant="body2" fontWeight="bold" sx={{textAlign: 'center'}}>
                  ⚠️ {m}
                </Typography>
              }
            />
          ) : (
            <ListItemText
              primary={
                <Typography variant="body2" sx={{textAlign: 'center'}}>
                  ❌ {m}
                </Typography>
              }
            />
          )}
        </ListItem>
      ))}
    </List>
  );
};

const getDetailsStatusMUIOper = (customer: ICustomerDataConsultCard, company?: string): React.ReactNode => {
  // Mostrar mensaje de RUT solo si hasRut es true (significa que requiere RUT)
  // y cavaliCode es 0 (no tiene código CAVALI)
  if (customer?.hasRut && customer?.cavaliCode === 0) {
    return <Typography variant="body2" color="warning.main">⚠️ Requiere RUT</Typography>;
  }

  return null;
};


  return (
    <>
      {modalMutualFunds.open && (
        <ModalMutualFunds
          open={modalMutualFunds.open}
          onClose={modalMutualFunds.closeModal}
        />
      )}
      {modalEdit.open && module === "operations-management" && (
        <ModalEdit open={modalEdit.open} onClose={modalEdit.closeModal} />
      )}
      {customerInfo.open && (
        <CustomerInformation
          open={customerInfo.open}
          onClose={customerInfo.closeModal}
        />
      )}
      {requirements.open && module !== "operations-management" && (
        <ModalRequirements
          open={requirements.open}
          onClose={requirements.closeModal}
          module={module}
        />
      )}
      {showPDF.open && (
        <FilePreview
          handleClose={showPDF.closeModal}
          open={showPDF.open}
          fileUrl={fileUrl}
        />
      )}
      {modalInvestmentFunds.open && (
        <FilePreview
          handleClose={modalInvestmentFunds.closeModal}
          open={modalInvestmentFunds.open}
          fileUrl={investmentFilePDF}
        />
      )}
      <TableRow
        data-index={virtualRow.index}
        ref={virtualizer.measureElement}
        style={{
          transform: `translateY(${virtualRow.start}px)`,
          position: "absolute",
          width: "100%",
          display: "table",
          tableLayout: "fixed",
        }}
        className={`${
          listCustomers.includes(customer) ? "bg-skyblue-150" : "bg-white"
        }`}
      >
        {module === 'card-management' &&
          <CustomTableCell width="50px" align="center">
            {module === "card-management" && (
              <CustomCheckbox
                disabled={customer.statusType !== StatusCustomer.APROVE}
                checked={listCustomers.includes(customer)}
                onChange={() => handleSelectCustomers(customer)}
              />
            )}
          </CustomTableCell>
        }
        <CustomTableCell sx={{minWidth: '100px', width: '100px'}} align="center">
          {customer.customerCode}
        </CustomTableCell>
        {
          module === "card-management" && (
            <CustomTableCell width="120px" align="center">
              <div className="flex justify-center items-center">
                <ButtonLinkExtranet
                  name={customer.extraWebTitle ?? "--"}
                  disabled={company === '22' ? customer.statusType !== '1' : customer.hasUser !== "1"}
                  onClick={() => onGnerateLinkExtranet(customer)}
                  type="button"
                />
              </div>
            </CustomTableCell>
          )
        }
        <CustomTableCell sx={{minWidth: '190px', width: '190px'}} align="center">
          <Container disableGutters sx={{display: 'flex', flexDirection: 'column', alignItems: 'center', pl: 0, pr: 0, m: 0}}>
            <ButtonStatus
              title={customer.descriptionStatus}
              codeStatus={customer.statusType}
            />
            {
              (module === "card-management" || module === 'complince-management') && getDetailsStatusMUI(customer, company)
            }
            {
              module === "operations-management" && getDetailsStatusMUIOper(customer, company)
            }

          </Container>
        </CustomTableCell>
        <CustomTableCell width="190px" align="center">
          <div className="flex flex-col items-center gap-y-4">
            <span>
              {customer.documentTypeDescription} - {customer.documentNumber}
            </span>
            {module === "card-management" && (
              <button
                type="button"
                className="bg-blue-200 px-4 py-1 rounded-lg w-fit hover:bg-blue-500"
                onClick={() => handleContinueFlow(customer)}
              >
                <PencilEditIcon className="text-white" />
              </button>
            )}
          </div>
        </CustomTableCell>
        <CustomTableCell width="190px" align="center">
          {customer.clientName.length > 50 ? (
              <Tooltip title={customer.clientName} arrow placement="top">
                <span style={{ display: 'inline-block' }}>
                  {customer.clientName.substring(0, 30)}...
                </span>
              </Tooltip>
            ) : (
              customer.clientName
            )}
        </CustomTableCell>
        {company !== '22' && (
          <CustomTableCell width="190px" align="center">
            {customer.employeeName ? (
              customer.employeeName
            ) : (
              <span
                className="underline text-blue-200 cursor-pointer"
                onClick={() => openModalEditOfficer(customer)}
              >
                Editar Funcionario
              </span>
            )}
          </CustomTableCell>
        )}
        <CustomTableCell width="190px" align="center">
          {customer.descriptionCustomerType} - {customer.descriptionAccount}
        </CustomTableCell>
        <CustomTableCell width="190px" align="center">
          <div className="flex justify-center items-center gap-x-2">
            <button
            type="button"
            onClick={() => handleDocuments(customer)}
            className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
            disabled={!customer.flagTerminated}
            >
              <DocumentTextIcon />
            </button>
            <button
              className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
              type="button"
              onClick={() => handleDocumentsApprove(customer, true)}
              disabled={!(customer.tieneFichaAprobada)}
            >
              <FileApproveIcon />
            </button>
          </div>
        </CustomTableCell>
        {/* <CustomTableCell width="190px" align="center">
          
        </CustomTableCell> */}
        {module !== "operations-management" && (
          <CustomTableCell width="190px" align="center">
            <div className="flex justify-center items-center gap-x-2">
              <button
                type="button"
                className="cursor-pointer"
                onClick={() => handleOpenRequirements(customer)}
              >
                <FolderOpenIcon sx={{ color: "#0E1640" }} />
              </button>
              <EyeButtonShowModal
                openModal={() => handleOpenCustomerInfo(customer)}
              />
            </div>
          </CustomTableCell>
        )}
        {module === "complince-management" && (
          <CustomTableCell width="190px" align="center">
            <button
              type="button"
              onClick={() => handleOpenPlaftRequirements(customer)}
              className="cursor-pointer disabled:cursor-not-allowed disabled:text-gray-200 text-blue-600"
              disabled={!customer.isPlaftActive}
            >
              <FileIcon />
            </button>
          </CustomTableCell>
        )}
        {module === "operations-management" && (
          <CustomTableCell width="190px" align="center">
            <div className="flex flex-col gap-y-4">
              <span>{customer.cavaliCode}</span>
              <span
                className={`underline text-blue-200 ${
                  // customer.flagTerminated
                  customer.cavaliCode === 0
                    ? "cursor-pointer"
                    : "cursor-not-allowed opacity-50"
                }`}
                onClick={
                  // (customer.flagTerminated || customer.hasRut)
                  customer.cavaliCode === 0
                    ? () => handleOpenEditCavali(customer)
                    : () => {}
                }
              >
                Editar
              </span>
            </div>
          </CustomTableCell>
        )}
        {module !== "operations-management" && (
          <CustomTableCell width="160px" align="center">
            <button
              type="button"
              className="cursor-pointer disabled:cursor-not-allowed text-blue-200 disabled:text-gray-200"
              onClick={() => openObservationPage(customer)}
              disabled={
                !(customer.statusType === StatusCustomer.OBSERVATION || customer.idChat !== '0')
              }
            >
              <MessageTextIcon />
            </button>
            <button
              type="button"
              className="cursor-pointer ml-2 disabled:cursor-not-allowed text-blue-200 disabled:text-gray-200"
              onClick={() => openModalObservationFiles(customer)}
              disabled={
                !(customer.statusType === StatusCustomer.OBSERVATION || customer.idChat !== '0')
              }
            >
              <EyeIcon />
            </button>
          </CustomTableCell>
        )}
        {module === "card-management" && (
          <CustomTableCell width="190px" align="center">
            {(customer.flagTerminated && customer.tieneFirmaCliente) ? (
              // Si ya está terminado y tiene firma -> mostrar check
              <CheckIcon className="text-green-500" />
            ) : (
              // Si no, mostrar el botón para reenviar firma
              <button
                type="button"
                className="cursor-pointer disabled:cursor-not-allowed text-blue-200 disabled:text-gray-50"
                onClick={() => handleOpenParticipantSignature(customer)}
                disabled={!customer.flagTerminated && !(customer.statusType === '8' && !customer.tieneFirmaCliente)}
              >
                <SmsTrackingIcon />
              </button>
            )}
          </CustomTableCell>
        )}
        {module === "card-management" && (
          <CustomTableCell width="190px" align="center">
              {(customer.flagTerminated && customer.tieneFirmaRepresentante) ? (
              // Si ya está terminado y tiene firma -> mostrar check
              <CheckIcon className="text-green-500" />
            ) : (
              // Si no, mostrar el botón para reenviar firma
            <button
              type="button"
              className="cursor-pointer disabled:cursor-not-allowed text-blue-200 disabled:text-gray-50"
              onClick={() => handleOpenOfficerSignature(customer)}
              disabled={!(customer.statusType === '1' ||  customer.tieneFirmaRepresentante)}
            >
              <SmsTrackingIcon />
            </button>
            )}
          </CustomTableCell>
        )}
      </TableRow>
    </>
  );
};
