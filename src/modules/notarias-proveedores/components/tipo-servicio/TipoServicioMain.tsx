"use client";

import {
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
  Paper,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { TrashIcon, PencilEditIcon } from "@global/icons";
import { useTipoServicioList } from "modules/notarias-proveedores/hooks/useTipoServicioList";
import { TIPO_SERVICIO_TABLE_COLUMNS } from "modules/notarias-proveedores/const/columns.const";
import { useRouter } from "next/navigation";
import { ITipoServicioItem } from "modules/notarias-proveedores/interfaces/response/solicitud.interface";

export const TipoServicioMain = () => {
  const router = useRouter();
  const { tipoServicios, isFetching, deleteId, setDeleteId, handleDelete, isDeleting } =
    useTipoServicioList();

  return (
    <div className="w-full p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold text-gray-800">Tipos de Servicio</h1>
        <button
          type="button"
          onClick={() => router.push("/intranet/notarias/tipo-servicio-form")}
          className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >
          + Nuevo
        </button>
      </div>

      {isFetching ? (
        <Skeleton variant="rectangular" height={200} className="rounded-xl" />
      ) : (
        <TableContainer component={Paper}>
          <Table sx={{ "& .MuiTableCell-root": { fontSize: "0.8rem" } }}>
            <TableHead>
              <TableRow>
                {TIPO_SERVICIO_TABLE_COLUMNS.map(({ key, label, align, width }) => (
                  <TableCell
                    key={key}
                    align={align}
                    sx={{
                      backgroundColor: "#f0f0f0",
                      color: "#333",
                      fontWeight: "bold",
                      ...(width ? { width } : {}),
                    }}
                  >
                    {label}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {tipoServicios.map((row: ITipoServicioItem) => (
                <TableRow
                  key={row.id}
                  sx={{ "&:hover": { backgroundColor: "#f9fafb" }, "&:last-child td": { border: 0 } }}
                >
                  <TableCell align="center">{row.id}</TableCell>
                  <TableCell align="left">{row.nombre}</TableCell>
                  <TableCell align="left">{row.co_cuenta_cont}</TableCell>
                  <TableCell align="left">{row.usuCrea}</TableCell>
                  <TableCell align="center">Activo</TableCell>
                  <TableCell align="center">
                    <IconButton
                      size="small"
                      title="Editar"
                      onClick={() => router.push(`/intranet/notarias/tipo-servicio-form?id=${row.id}`)}
                    >
                      <PencilEditIcon className="w-4 h-4 text-blue-600" />
                    </IconButton>
                    <IconButton
                      size="small"
                      title="Eliminar"
                      onClick={() => setDeleteId(row.id)}
                    >
                      <TrashIcon className="w-4 h-4 text-red-600" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
              {tipoServicios.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 4, color: "#999" }}>
                    No se encontraron registros
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <Dialog open={Boolean(deleteId)} onClose={() => setDeleteId(null)}>
        <DialogTitle>Confirmar eliminación</DialogTitle>
        <DialogContent>
          <DialogContentText>¿Estás seguro de que deseas eliminar este tipo de servicio?</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteId(null)}>Cancelar</Button>
          <Button
            variant="contained"
            color="error"
            disabled={isDeleting}
            onClick={() => deleteId && handleDelete(deleteId)}
          >
            {isDeleting ? <CircularProgress size={16} sx={{ color: "white" }} /> : "Eliminar"}
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};
