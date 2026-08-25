import { DocumentTextIcon } from "@global/icons";
import { IModalPropsComponent } from "@global/interface/modals.interface";
import { Table, TableBody, TableCell, TableHead, TableRow } from "@mui/material";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import Link from "next/link";

interface ModalCardsEndProps extends IModalPropsComponent {
  data: {
    company: string;
    key: string;
    link: string;
    companyName: string;
    description: string;
    color: string;
  }[];
}

export const ModalCardsEnd = ({ onClose, open, data }: ModalCardsEndProps) => {
  return (
    <CustomModal onClose={onClose} open={open}>
      <h3 className="text-blue-400 text-center font-bold text-xl lg:text-2xl pt-5">
        Información del Cliente
      </h3>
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
          {data.map((card) => (
            <TableRow key={card.key}>
              <TableCell align="left">{card.description}</TableCell>
              <TableCell align="center">
                <Link
                  type="button"
                  href={card.link}
                  target="_blank"
                >
                  <DocumentTextIcon className="text-blue-400" />
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </CustomModal>
  );
};
