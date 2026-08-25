import { CustomModal } from "@ui/CustomModal/CustomModal";
import { useModalMutualFunds } from "./useModalMutualFunds";
import {
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";
import { DocumentTextIcon } from "@global/icons";
import { IModalPropsComponent } from "@global/interface/modals.interface";

export const ModalMutualFunds = ({ onClose, open }: IModalPropsComponent) => {
  const {
    listDocumentsRequirements,
    isFetchingListDocumentsRequirements,
    downloadCard,
  } = useModalMutualFunds();

  return (
    <CustomModal onClose={onClose} open={open}>
      <h3 className="text-blue-400 text-center font-bold text-xl lg:text-2xl pt-5">
        Información del Cliente
      </h3>
      {isFetchingListDocumentsRequirements ? (
        <Skeleton
          variant="rectangular"
          height="400px"
          sx={{ marginTop: "20px" }}
        />
      ) : (
        <Table className="mt-5">
          <TableHead
            sx={{
              backgroundColor: "skyblue.600",
            }}
          >
            <TableRow>
              <TableCell align="center">Descripción</TableCell>
              <TableCell align="center">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {listDocumentsRequirements.map((document) => (
              <TableRow key={document.documentType}>
                <TableCell align="left">{document.description}</TableCell>
                <TableCell align="center">
                  <button
                    type="button"
                    onClick={() => downloadCard(document)}
                  >
                    <DocumentTextIcon className="text-blue-400" />
                  </button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </CustomModal>
  );
};
