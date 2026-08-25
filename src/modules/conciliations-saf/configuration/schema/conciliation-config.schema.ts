import * as yup from "yup";

export const concilConfigReqSchema = yup.object().shape({
    conciliationDate: yup.string()
    .required("La fecha de conciliación es necesaria"),
    // .test(
    //     "fecha-conciliacion",
    //     function (value) {
    //     const { cavaliDataDate } = this.parent;
    //     if(!cavaliDataDate) return true;

    //     const concDate = new Date(value);
    //     const cavalDate = new Date(cavaliDataDate); 

    //     if (concDate < cavalDate) {
    //       return this.createError({
    //         message: `La fecha de conciliación debe ser mayor a la de cavali.`,
    //       });
    //     }
    //     return true;
    //   }
    // ),
    cavaliDataDate: yup.string().required("La fecha de cavali es necesaria")
});

export type ConcilConfigReqSchema = yup.InferType<typeof concilConfigReqSchema>;
