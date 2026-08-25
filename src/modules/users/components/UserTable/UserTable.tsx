"use client";

import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

import { UserRowTable } from "../UserRowTable/UserRowTable";
import { IUser } from "modules/users/interfaces/user-interface";

export interface UsersTableProps {
  users: IUser[];
}

export const UsersTable = ({ users }: UsersTableProps) => {
  return (
    <Box sx={{ marginTop: "20px", paddingX: { xs: "20px", lg: "0" } }}>
      <TableContainer
        sx={{
          paddingBottom: "20px",
          overflowX: "auto",
          "&::-webkit-scrollbar": {
            height: "18px",
          },
          "&::-webkit-scrollbar-track": {
            background: "#74C947",
            borderRadius: "10px",
            height: "18px",
          },
          "&::-webkit-scrollbar-thumb": {
            background: "#FFFFFF",
            borderRadius: "10px",
            border: "2px solid transparent",
            backgroundClip: "content-box",
          },
        }}
      >
        <Table
          sx={{
            minWidth: "max-content",
          }}
        >
          <TableHead
            sx={{
              backgroundColor: "skyblue.600",
            }}
          >
            <TableRow>
              <TableCell align="center" sx={{ width: "90px" }}>
                Código
              </TableCell>
              <TableCell align="center" sx={{ width: "90px" }}>
                DNI
              </TableCell>
              <TableCell align="center" sx={{ width: "140px" }}>
                Nombres
              </TableCell>
              <TableCell align="center" sx={{ width: "140px" }}>
                Apellido Paterno
              </TableCell>
              <TableCell align="center" sx={{ width: "140px" }}>
                Apellido Materno
              </TableCell>
              <TableCell align="center" sx={{ width: "90px" }}>
                Teléfono
              </TableCell>
              <TableCell align="center" sx={{ width: "140px" }}>
                Correo
              </TableCell>
              <TableCell align="center" sx={{ width: "240px" }}>
                Datos Completos
              </TableCell>
              {/* <TableCell align="center" sx={{ width: "130px" }}>
                  Permisos
                </TableCell> */}
            </TableRow>
          </TableHead>
          <TableBody
            sx={{
              backgroundColor: "#FFFFFF",
            }}
          >
            {users.length > 0 &&
              users.map((user) => <UserRowTable key={user.code} user={user} />)}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};
