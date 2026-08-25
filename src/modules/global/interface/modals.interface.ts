export interface IModals {
  open: boolean;
  closeModal: () => void;
  openModal: () => void;
}

export interface IModalPropsComponent {
  open: boolean;
  onClose: () => void;
}