'use client';

import { useEffect } from 'react';
import { CustomModal } from '@ui/CustomModal/CustomModal';

interface Props {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  width?: string;
  disableBackdropClick?: boolean;
}

export const CampaignModal = ({ open, onClose, children, width, disableBackdropClick = false }: Props) => {
  useEffect(() => {
    if (!open) return;
    const handleMouseDown = (e: MouseEvent) => {
      if (!disableBackdropClick && (e.target as HTMLElement).classList.contains('MuiBackdrop-root')) onClose();
    };
    document.addEventListener('mousedown', handleMouseDown);
    return () => document.removeEventListener('mousedown', handleMouseDown);
  }, [open, onClose, disableBackdropClick]);

  return (
    <CustomModal open={open} onClose={onClose} width={width}>
      {children}
    </CustomModal>
  );
};
