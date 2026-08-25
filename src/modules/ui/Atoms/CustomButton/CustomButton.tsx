import { cn } from '@global/utils/mergeClasses';
import { cva, VariantProps } from 'class-variance-authority';

const buttonVariants = cva(['text-base'], {
	variants: {
		variant: {
			primary: 'btn-blue',
			none:'none',
			success: 'btn-success',
			danger: 'btn-danger',
			outline: 'btn-white-blue',
			edit: 'btn-blue-dark',
			green: 'btn-success',
			report: 'btn-blue-dark !bg-[#D69F1A]',
			link: 'bg-transparent text-[#14205B] text-xs font-medium rounded-[25px] border border-[#777EA0] py-1 px-[5px]',
			'primary-icon': 'btn-blue flex items-center gap-2',
			'outline-icon': 'btn-white-blue flex items-center gap-2',
			'link-sencondary':
				'bg-transparent text-[#EF181B] text-xs font-medium rounded-[25px] py-1 px-[5px] underline',
		},
		sizes: {
			sm: 'h-[40px] min-w-[130px] text-[14px] line-clamp-[20px]',
			md: 'h-[44px] lg:h-[58px] lg:!text-xl',
		},
	},
	defaultVariants: {
		variant: 'primary',
		sizes: 'md',
	},
});

interface ButtonProps
	extends React.ButtonHTMLAttributes<HTMLButtonElement>,
		VariantProps<typeof buttonVariants> {
	className?: string;
	children?: React.ReactNode;
}

export const CustomButton = ({
	variant,
	sizes,
	className,
	children,
	...props
}: ButtonProps) => {
	return (
		<button
			{...props}
			className={cn(buttonVariants({ variant, sizes, className }))}>
			{children}
		</button>
	);
};
