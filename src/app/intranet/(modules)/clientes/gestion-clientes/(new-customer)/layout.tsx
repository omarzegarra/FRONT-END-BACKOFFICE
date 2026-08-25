import { NewCustomerProvider } from '@global/providers/NewCustomerProvider';

export default function NewCustomerLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return <NewCustomerProvider>{children}</NewCustomerProvider>;
}
