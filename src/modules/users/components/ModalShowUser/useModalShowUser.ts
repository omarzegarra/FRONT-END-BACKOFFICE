import { useState } from "react"

export const useModalShowUser = () => {

  const [showPermits, setShowPermits] = useState(false);

  const handleOpenPermits = () => {
    setShowPermits(true);
  };

  const handleClosePermits = () => {
    setShowPermits(false);
  };

  return {
    showPermits,
    handleOpenPermits,
    handleClosePermits,
  }
}
