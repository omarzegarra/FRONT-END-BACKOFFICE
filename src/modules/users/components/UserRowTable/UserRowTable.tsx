import { TableCell, TableRow } from "@mui/material";
import { SwitchChangeStatus } from "../SwitchChangeStatus/ButtonChangeStatus";
import { AssignOfficer } from "../AssignOfficer/AssignOfficer";
import { useUserRowTable } from "./useUserRowTable";
import { ModalShowUser } from "../ModalShowUser/ModalShowUser";
import { UserManage } from "../UserManage/UserManage";
import { NewOfficer } from "../NewOfficer/NewOfficer";
import { IUser } from "modules/users/interfaces/user-interface";
import { EyeButtonShowModal } from "@ui/Atoms/EyeButtonShowModal";

interface Props {
  user: IUser;
}

export const UserRowTable = ({ user }: Props) => {
  const {
    modalShowUser,
    handleCloseModalShowUser,
    handleOpenModalShowUser,
    editProfile,
    handleCloseEditProfile,
    handleOpenEditProfile,
    handleCloseNewOfficer,
    handleOpenNewOfficer,
    newOfficer,
  } = useUserRowTable();

  return (
    <>
      {modalShowUser && (
        <ModalShowUser
          open={modalShowUser}
          onClose={handleCloseModalShowUser}
          openEditProfile={() => handleOpenEditProfile(user)}
        />
      )}
      {editProfile && (
        <UserManage
          open={editProfile}
          onClose={handleCloseEditProfile}
        />
      )}
      {newOfficer && (
        <NewOfficer open={newOfficer} onClose={handleCloseNewOfficer} />
      )}
      <TableRow
      // className={`${selectRow.includes(data.id) ? "bg-skyblue-150" : ""}`}
      >
        <TableCell align="center" sx={{ paddingY: "32px" }}>
          {user.code}
        </TableCell>
        <TableCell align="center" sx={{ paddingY: "32px" }}>
          {user.dni}
        </TableCell>
        <TableCell align="center" sx={{ paddingY: "32px" }}>
          {user.name}
        </TableCell>
        <TableCell align="center" sx={{ paddingY: "32px" }}>
          {user.patternalSurname}
        </TableCell>
        <TableCell align="center" sx={{ paddingY: "32px" }}>
          {user.maternalSurname}
        </TableCell>
        <TableCell align="center" sx={{ paddingY: "32px" }}>
          {user.cellphone}
        </TableCell>
        <TableCell align="center" sx={{ paddingY: "32px" }}>
          {user.email}
        </TableCell>
        <TableCell align="center" sx={{ paddingY: "32px" }}>
          <div className="flex gap-x-2 justify-center items-center">
            <SwitchChangeStatus status={user.status} userId={user.code} />
            <EyeButtonShowModal openModal={() => handleOpenModalShowUser(user)} />
            <AssignOfficer openNewOfficer={() => handleOpenNewOfficer(user)} />
          </div>
        </TableCell>
        {/* <TableCell align="center" sx={{ paddingY: "32px" }}>
          <div className="flex gap-x-2 justify-center items-center">
            <span className="underline decoration-solid">Permisos</span>
            <LockIcon />
          </div>
        </TableCell> */}
      </TableRow>
    </>
  );
};
