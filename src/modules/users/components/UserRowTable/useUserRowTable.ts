import { useState } from "react"
import { useUserStore } from "../UserManage/provider/useUserStore";
import { IUser } from "modules/users/interfaces/user-interface";

export const useUserRowTable = () => {

  const [modalShowUser, setModalShowUser] = useState(false);
  const [editProfile, setEditProfile] = useState(false);
  const [newOfficer, setNewOfficer] = useState(false);

  const setUser = useUserStore((state) => state.setUser);

  const handleOpenModalShowUser = (user: IUser) => {
    setModalShowUser(true);
    setUser(user);
  }

  const handleCloseModalShowUser = () => {
    setModalShowUser(false);
  }

  const handleOpenEditProfile = (user: IUser) => {
    setEditProfile(true);
    setUser(user);
  };

  const handleCloseEditProfile = () => {
    setEditProfile(false);
  };

  const handleOpenNewOfficer = (user: IUser) => {
    setNewOfficer(true);
    setUser(user);
  };  

  const handleCloseNewOfficer = () => {
    setNewOfficer(false);
  };

  return {
    modalShowUser,
    handleOpenModalShowUser,
    handleCloseModalShowUser,
    editProfile,
    handleOpenEditProfile,
    handleCloseEditProfile,
    newOfficer,
    handleOpenNewOfficer,
    handleCloseNewOfficer,
    setUser,
  }
}
