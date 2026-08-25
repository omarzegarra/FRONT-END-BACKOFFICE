import {
  Box,
  Button,
  Dialog,
  DialogContent,
  IconButton,
  TableCell,
  TableRow,
  Typography,
} from "@mui/material";
import { CustomCheckbox } from "@ui/Atoms/CustomCheckbox/CustomCheckbox";
import { ITransferencia } from "modules/transferencias/interfaces/response/listar-transferencia.interface";
import { useRowSelect } from "@global/providers/RowSelectProvider";
import { CheckBlueIcon, DocumentUploadIcon, EyeIcon } from "@global/icons";
import { useDescargarImagenDeposito } from "modules/transferencias/hooks/useDescargarImagenDeposito";
import { useMostrarImagenDeposito } from "modules/transferencias/hooks/useMostrarImagen";
import { useState } from "react";
import { VirtualItem, Virtualizer } from "@tanstack/react-virtual";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";

interface Props {
  data: ITransferencia;
  virtualRow: VirtualItem;
  rowVirtualizer: Virtualizer<HTMLDivElement, HTMLTableRowElement>;
}

export const RowTableTransferencia = ({
  data,
  rowVirtualizer,
  virtualRow,
}: Props) => {
  const { handleSelectRow, selectRow } = useRowSelect();

  const { mutate: descargarImg } = useDescargarImagenDeposito();

  const { mutate: mostrarImg } = useMostrarImagenDeposito();
  const [modalUrl, setModalUrl] = useState<string | null>(null);
  const [modalTipo, setModalTipo] = useState<string | null>(null);
  const [openModal, setOpenModal] = useState(false);

  const handleMostrar = (idTransaccion: number) => {
    mostrarImg(idTransaccion, {
      onSuccess: ({ blobUrl, tipo }) => {
        setModalUrl(blobUrl);
        setModalTipo(tipo);
        setOpenModal(true);
      },
    });
  };

  const handleDescarga = (idTransaccion: number) => {
    descargarImg(idTransaccion);
  };

  return (
    <>
      <Dialog open={openModal} onClose={() => setOpenModal(false)}>
        <DialogContent>
          {modalTipo?.includes("pdf") ? (
            <iframe src={modalUrl!} className="w-full h-[80vh]" />
          ) : (
            <img src={modalUrl!} className="max-h-[80vh] w-auto mx-auto" />
          )}
        </DialogContent>
      </Dialog>

      <TableRow
        data-index={virtualRow.index}
        className={`${selectRow.includes(data) ? "bg-skyblue-150" : ""}`}
        ref={rowVirtualizer.measureElement}
        style={{
          transform: `translateY(${virtualRow.start}px)`,
          position: "absolute",
          width: "100%",
          backgroundColor: "#FFFFFF",
          color: "#14205B",
        }}
      >
        <CustomTableCell width="120px" align="center">
          <div className="flex flex-col items-center">
            <CustomCheckbox
              checked={selectRow.includes(data)}
              onChange={() => handleSelectRow(data)}
            />
          </div>
        </CustomTableCell>
        <CustomTableCell width="120px" align="center">
          <Box
            display="flex"
            alignItems="center"
            justifyContent="center"
            gap="4px"
            sx={{ fontWeight: 500, fontSize: 14 }}
          >
            {data.idTransaccion}
            <CheckBlueIcon sx={{ width: 20, height: 20 }} />
          </Box>
        </CustomTableCell>
        <CustomTableCell width="120px" align="center">
          <Typography sx={{ fontWeight: 500, fontSize: 14 }}>
            {data.codCli}
          </Typography>
        </CustomTableCell>
        <CustomTableCell width="150px" align="center">
          <Box
            display="flex"
            alignItems="center"
            justifyContent="center"
            gap="4px"
            sx={{ fontWeight: 500, fontSize: 14 }}
          >
            {data.tipoDocDesc ?? "" + ": "}
            {data.nroDoc}
          </Box>
        </CustomTableCell>
        <CustomTableCell width="158px" align="center">
          <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            sx={{ fontWeight: 500, fontSize: 14 }}
          >
            {/* Nombre + Imagen en una fila */}
            <Box display="flex" alignItems="center" gap="8px">
              <img
                src={data.bancoLogoUrl}
                alt="logo"
                style={{ width: 24, height: 24 }}
              />
              <span>{data.bancoNombre}</span>
            </Box>

            {/* Cuenta debajo */}
            <Box mt={1}>
              <span>{data.cuentaTran}</span>
            </Box>
          </Box>
        </CustomTableCell>

        <CustomTableCell width="150px" align="center">
          {data.nombreCli}
        </CustomTableCell>
        <CustomTableCell width="140px" align="center">
          {data.fechaReg}
        </CustomTableCell>
        <CustomTableCell
          width="100px"
          align="center"
          sx={{ fontWeight: 500, fontSize: 14 }}
        >
          {data.monedaDesc == "SOL" ? "S/" : "$"} {data.montoTran}
        </CustomTableCell>
        <CustomTableCell width="140px" align="center">
          {data.nroOperacion}
        </CustomTableCell>
        <CustomTableCell width="180px" align="center">
          <Box display="flex" alignItems="center" gap={1}>
            <Button
              variant="contained"
              disableElevation
              sx={{
                backgroundColor: data.estColorBox, // verde muy suave
                color: data.estColorText, // texto verde
                fontWeight: 500,
                textTransform: "none",
                fontSize: "14px",
                width: 96,
              }}
            >
              {data.estDesc}
            </Button>

            <IconButton
              onClick={() => handleMostrar(data.idTransaccion)}
              sx={{
                backgroundColor: data.estColorIcon,
                color: "#fff",
                width: 28,
                height: 34,
                borderRadius: "5px",
                "&:hover": {
                  backgroundColor: data.estColorIcon,
                },
              }}
            >
              <EyeIcon sx={{ width: 16, height: 16 }} />
            </IconButton>

            <IconButton
              onClick={() => handleDescarga(data.idTransaccion)}
              sx={{
                backgroundColor: data.estColorIcon,
                color: "#fff",
                width: 28,
                height: 34,
                borderRadius: "5px",
                "&:hover": {
                  backgroundColor: data.estColorIcon,
                },
              }}
            >
              <DocumentUploadIcon sx={{ width: 16, height: 16 }} />
            </IconButton>
          </Box>
        </CustomTableCell>
        <CustomTableCell
          width="140px"
          align="center"
          sx={{ fontWeight: 500, fontSize: 14 }}
        >
          {data.tipoTranDesc}
        </CustomTableCell>
      </TableRow>
    </>
  );
};
