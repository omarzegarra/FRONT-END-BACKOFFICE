import { useState } from "react";

export const useUserMenu = () => {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const toggleUserMenu = () => {
    setIsUserMenuOpen((prev) => !prev);
  };

  const handleCloseUserMenu = () => {
    setIsUserMenuOpen(false);
  };

  return { isUserMenuOpen, toggleUserMenu, handleCloseUserMenu };
};