import * as yup from 'yup';



export const accountPlan = yup.object().shape({
  hasChangeAccountingPlan: yup.string().required("Campo obligatorio")
});

export type AccountingPlan = yup.InferType<typeof accountPlan>;