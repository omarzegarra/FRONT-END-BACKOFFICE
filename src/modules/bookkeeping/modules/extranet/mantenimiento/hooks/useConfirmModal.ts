import { useState } from "react";

interface ConfirmOptions {
  title: string;
  message: string;
  onConfirm: () => Promise<void> | void;
}

export const useConfirmModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [onConfirmAction, setOnConfirmAction] = useState<
    () => Promise<void> | void
  >(() => {});

  const open = ({ title, message, onConfirm }: ConfirmOptions) => {
    setTitle(title);
    setMessage(message);
    setOnConfirmAction(() => onConfirm);
    setIsOpen(true);
  };

  const close = () => {
    if (loading) return;
    setIsOpen(false);
  };

  const confirm = async () => {
    try {
      setLoading(true);
      await onConfirmAction();
      setIsOpen(false);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return {
    isOpen,
    title,
    message,
    loading,
    open,
    close,
    confirm,
  };
};