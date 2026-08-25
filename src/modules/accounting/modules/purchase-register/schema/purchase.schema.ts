import * as yup from "yup";

const getPeruDate = () => {
	const parts = new Intl.DateTimeFormat("en-US", {
		timeZone: "America/Lima",
		year: "numeric",
		month: "numeric",
	}).formatToParts(new Date());
	return {
		year: Number(parts.find((p) => p.type === "year")?.value ?? 0),
		month: Number(parts.find((p) => p.type === "month")?.value ?? 0),
	};
};

export const purchaseSchema = yup
	.object({
		periodicity: yup.string().min(1, "Campo obligatorio"),
		company: yup
			.array()
			.min(1, "Campo obligatorio")
			.required("Campo obligatorio"),
		year: yup.string().required("Campo obligatorio"),
		month: yup.string().when("periodicity", {
			is: (periodicity: string) => periodicity === "mensual" || !periodicity,
			then: (schema) => schema.required("Campo obligatorio"),
			otherwise: (schema) => schema.notRequired(),
		}),
	})
	.test("period-not-future", "", function (values) {
		const { year, month, periodicity } = values;
		const { year: currentYear, month: currentMonth } = getPeruDate();

		if (year && Number(year) > currentYear) {
			return this.createError({
				path: "year",
				message: `El año no puede ser mayor al año actual (${currentYear})`,
			});
		}

		const monthNum = month ? Number(month.split("-")[1]) : NaN;

		if (
			periodicity === "mensual" &&
			year &&
			month &&
			Number(year) === currentYear &&
			monthNum > currentMonth
		) {
			return this.createError({
				path: "month",
				message: `El mes no puede ser mayor al mes actual (${currentMonth})`,
			});
		}

		return true;
	});

export type PurchaseSchema = yup.InferType<typeof purchaseSchema>;
