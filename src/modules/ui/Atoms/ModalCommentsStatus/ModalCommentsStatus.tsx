import { ReceiptEditIcon, UserOutlineIcon } from "@global/icons";
import {
  Avatar,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import {
  IValuesCustodyLetter,
  SelectedCodes,
} from "modules/values/interfaces/response/custody-letter.interface";
import { useCommentsStatus } from "./useCommentsStatus";
import { CommentStatus } from "../CommentStatus/CommentStatus";
import { CustomTextarea } from "../CustomTextarea/CustomTextarea";
import { CustomButton } from "../CustomButton/CustomButton";
import { IModalPropsComponent } from "@global/interface/modals.interface";

interface Props extends IModalPropsComponent {
  codes?: SelectedCodes;
  currentValue?: IValuesCustodyLetter;
  queryName?: string;
}

export const ModalCommentsStatus = ({
  onClose,
  open,
  codes,
  currentValue,
  queryName,
}: Props) => {
  const {
    data,
    isFetching,
    isPendingCreateComment,
    onSubmit,
    handleSubmit,
    control,
    watchComment,
  } = useCommentsStatus(
    {
      ...codes,
      valueCode: currentValue.valueCode,
    },
    queryName
  );
  return (
    <CustomModal open={open} onClose={onClose} width="670px">
      <div className="flex items-center justify-center text-blue-600 gap-x-8 pt-10">
        <ReceiptEditIcon className="text-[25px]" />
        <h3 className="font-medium text-xl">Estado</h3>
      </div>

      <TableContainer className="mt-5">
        <Table>
          <TableHead className="bg-skyblue-250">
            <TableRow>
              <TableCell
                className="text-xs lg:text-sm"
                sx={{ fontWeight: "500" }}
                align="center"
              >
                Fecha
              </TableCell>
              <TableCell
                className="text-xs lg:text-sm"
                sx={{ fontWeight: "500" }}
                align="center"
              >
                Hora
              </TableCell>
              <TableCell
                className="text-xs lg:text-sm"
                sx={{ fontWeight: "500" }}
                align="center"
              >
                Cliente
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody className="bg-gray-150">
            {!isFetching && data ? (
              <TableRow>
                <TableCell
                  align="center"
                  className="border-none px-2 text-xs lg:text-sm lg:px-4"
                >
                  {data?.regDate}
                </TableCell>
                <TableCell
                  align="center"
                  className="border-none px-2 text-xs lg:text-sm lg:px-4"
                >
                  {data?.regTime}
                </TableCell>
                <TableCell
                  align="center"
                  className="border-none px-2 text-xs lg:text-sm lg:px-4"
                >
                  {data?.regUserName}
                </TableCell>
              </TableRow>
            ) : (
              <TableRow className="border-none relative">
                <TableCell align="center" className="overflow-hidden m-0 p-8">
                  <CircularProgress
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                    size={20}
                  />
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-5">
        <CustomTextarea
          control={control}
          name="comment"
          placeholder="Escribe un comentario..."
          height="80px"
          width="100%"
        />
        <CustomButton
          sizes="sm"
          disabled={isPendingCreateComment || !watchComment}
          className="mt-2"
          type="submit"
          variant="primary"
        >
          Registrar comentario
        </CustomButton>
      </form>
      <div className="space-y-4 mt-5 max-h-[400px] overflow-auto">
        <Typography variant="body1" className="text-gray-600 font-medium">
          Detalles de observación
        </Typography>

        {isFetching ? null : data?.comments && data.comments.length > 0 ? (
          data.comments.map((item) => (
            <CommentStatus
              key={item.regTime}
              manager={item.regUserName}
              comment={item.commentText}
              date={item.regDate}
              hours={item.regTime}
            />
          ))
        ) : (
          <Typography variant="body2" className="text-gray-600 text-center">
            No hay comentarios de observación
          </Typography>
        )}
      </div>
    </CustomModal>
  );
};
