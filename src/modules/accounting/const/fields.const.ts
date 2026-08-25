import { FieldValues } from "react-hook-form";
import { FieldsProps } from "../components/RegisterForm";
import { PurchaseSchema } from "../modules/purchase-register/schema/purchase.schema";
import { SalesSchema } from "../modules/sales-register/schemas/sales.schema";
import { BookSchema } from "../schemas/book.schema";

const createFormFields = <T extends FieldValues>(fields: FieldsProps<T>) => fields;

export const PURCHASE_REGISTER_FIELDS = createFormFields<PurchaseSchema>({
	select: {
		name: 'periodicity',
		label: 'Seleccione la periodicidad:',
	},
	year: {
		name: 'year',
		label: 'Seleccione el año:',
	},
	month: {
		name: 'month',
		label: 'Seleccione el mes:',
	},
	company: {
		name: 'company',
		label: 'Seleccione la empresa:',
	}
});

export const SALES_REGISTER_FIELDS = createFormFields<SalesSchema>({
	select: {
		name: 'salesType',
		label: 'Tipo de venta:',
	},
	year: {
		name: 'year',
		label: 'Seleccione el año:',
	},
	month: {
		name: 'month',
		label: 'Seleccione el mes:',
	},
	company: {
		name: 'company',
		label: 'Seleccione la empresa:',
	}
});

export const BOOKS_REGISTER_FIELDS = createFormFields<BookSchema>({
	year: {
		name: 'year',
		label: 'Seleccione el año:',
	},
	month: {
		name: 'month',
		label: 'Seleccione el mes:',
	},
	company: {
		name: 'company',
		label: 'Seleccione la empresa:',
	}
});