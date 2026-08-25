import { cn } from "@global/utils/mergeClasses";
import { Box, Modal } from "@mui/material";
import { ButtonCloseModal } from "@ui/Atoms/ButtonCloseModal/ButtonCloseModal";
import { cva, VariantProps } from "class-variance-authority";
import { useEffect } from "react";

const modalVariants = cva(
  ["modal-primary outline-none w-[90%] lg:w-full overflow-auto"],
  {
    variants: {
      variant: {
        primary: "bg-white p-4",
        secondary: "p-1 bg-transparent",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  },
);

interface ModalProps extends VariantProps<typeof modalVariants> {
	open: boolean;
	onClose: () => void;
	children: React.ReactNode;
	width?: string;
	className?: string;
	classNameButton?: string;
	disableEnforceFocus?: boolean;
	hideCloseButton?: boolean;
}

export const CustomModal = ({
	open,
	onClose,
	children,
	className,
	width = '612px',
	variant,
	classNameButton,
	disableEnforceFocus = false,
	hideCloseButton = false,
}: ModalProps) => {
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [open]);

	return (
		<Modal
			open={open}
			className='z-[990] p-4'
			disableEnforceFocus={disableEnforceFocus}>
			<Box
				className={cn(className, modalVariants({ variant }))}
				sx={{ maxWidth: width }}
			>
				{/* <div className="relative w-full h-full">
					<ButtonCloseModal className={classNameButton} onClose={onClose} />
					<div className="overflow-y-auto px-12 pt-12 pb-12 pr-12 max-h-[calc(100vh-64px)]">
						{children}
					</div>
				</div> */}
				<div className={`relative w-full h-full lg:overflow-x-hidden`}>
					{!hideCloseButton && <ButtonCloseModal className={classNameButton} onClose={onClose} />}
					{children}
				</div>

			</Box>
		</Modal>
	);
};
