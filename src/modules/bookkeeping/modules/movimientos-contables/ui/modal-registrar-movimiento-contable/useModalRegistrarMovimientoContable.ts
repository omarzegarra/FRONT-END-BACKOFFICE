import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import dayjs from "dayjs";
import { useTransacciones } from "modules/bookkeeping/modules/dinamica-contable/hooks/useTransacciones";
import { useEffect, useMemo, useState } from "react";
import { useFieldArray, useForm, useWatch } from "react-hook-form";
import { toast } from "react-toastify";
import { RegistrarMovimeintoContableSchema, registrarMovimientoContableSchema } from "../../schema/registrar-movimiento-contable.schema";
import { MODAL_REGISTRAR_MOVIMIENTO_CONTABLE_DEFAULT } from "../../const";
import { getReferenciaContable, registrarMovimientoContable } from "../../service/movimientos-contables.service";
import { getDinamicaContableConfiguracion } from "modules/bookkeeping/modules/dinamica-contable/service/dinamica-contable.service";

export const useModalRegistrarMovimientoContable = (
      patrimonio: string,
      open: boolean,
      onClose: () => void,
      initialValues?: Partial<RegistrarMovimeintoContableSchema>
  ) => {

      const {
          control,
          handleSubmit,
          watch,
          setValue,
          reset,
          formState: { isValid }
      } = useForm<RegistrarMovimeintoContableSchema>({
          resolver: yupResolver(registrarMovimientoContableSchema),
          mode: "onChange",
          defaultValues: {
              ...MODAL_REGISTRAR_MOVIMIENTO_CONTABLE_DEFAULT,
              detalles: []
          }
      });

      const { fields, replace } = useFieldArray({
          control,
          name: "detalles"
      });

      const queryClient = useQueryClient();
      const [ errorMessage, setErrorMessage ] = useState("");

      const transaccionSeleccionada = watch("transaccion");

      useEffect(() => {
          if (!open) {
              return;
          }

          reset({
              ...MODAL_REGISTRAR_MOVIMIENTO_CONTABLE_DEFAULT,
              patrimonio,
              detalles: [],
              fechaIngreso: dayjs().format("YYYY-MM-DD"),
              ...initialValues
          });
          setErrorMessage("");
      }, [ open, patrimonio, reset ]);

      const {
          transaccionList,
          filteredTransacciones,
          searchTransaccion,
          handleSearchTransaccion,
          isFetchingTransacciones
      } = useTransacciones(patrimonio);

      const { data: configData, isFetching: isFetchingConfig } = useQuery({
          queryKey: ["config-trx-movimiento", patrimonio, transaccionSeleccionada],
          queryFn: () => getDinamicaContableConfiguracion({
              patrimonio,
              transacciones: transaccionSeleccionada
          }),
          enabled: Boolean(patrimonio && transaccionSeleccionada)
      });

      const { data: referenciaData, isFetching: isFetchingReferencia } = useQuery({
            queryKey: ["referencia-movimiento", patrimonio, open],  // open en el key → nueva query cada vez que abre
            queryFn: () => getReferenciaContable(patrimonio),
            enabled: Boolean(patrimonio && open),  // solo cuando el modal está abierto
            staleTime: 0  // siempre busca número fresco (es auto-incremental)
        });

        useEffect(() => {
            if (open && referenciaData?.data?.referencia) {
                setValue("referencia", referenciaData.data.referencia, { shouldValidate: true });
            }
        }, [referenciaData, open]);

      const reglas = configData?.data?.reglas ?? [];
      const esMultiCuenta = reglas.length > 0;

      const cuentasEnDolares = useMemo(
            () => reglas.map(r => r.moneda !== undefined && r.moneda !== 1),
            [reglas]
        );

      useEffect(() => {
          if (esMultiCuenta) {
               replace(reglas.map((r) => ({
                    cuenta: String(r.cuenta),
                    debe: 0,
                    haber: 0,
                    debeMe: 0,
                    haberMe: 0,
                })));
          } else {
              replace([]);
          }
      }, [reglas.length, esMultiCuenta]);

      const detallesWatch = useWatch({ control, name: "detalles" });
      const montoWatch = useWatch({ control, name: "monto" });
      const tipoCambioWatch = useWatch({ control, name: "tipoCambio" });

      const tipoCambioActivo = useMemo(() => {
          if (esMultiCuenta) {
                return (detallesWatch ?? []).some((d, i) =>
                    cuentasEnDolares[i] &&
                    (Number(d?.debeMe) > 0 || Number(d?.haberMe) > 0)
                );
            }
          return reglas.some(r => r.moneda !== undefined && r.moneda !== 1) && Number(montoWatch) > 0;
      }, [esMultiCuenta, detallesWatch, montoWatch, reglas]);

       const meMontosKey = (detallesWatch ?? []).map((d, i) =>
            cuentasEnDolares[i] ? `${Number(d?.debeMe ?? 0)},${Number(d?.haberMe ?? 0)}` : ""
        ).join("|");

        useEffect(() => {
            if (!esMultiCuenta) return;
            const tc = Number(tipoCambioWatch ?? 1);
            (detallesWatch ?? []).forEach((d, i) => {
                if (!cuentasEnDolares[i]) return;
                const debeMe  = Number(d?.debeMe  ?? 0);
                const haberMe = Number(d?.haberMe ?? 0);
                setValue(`detalles.${i}.debe`  as any, debeMe  > 0 ? Number((debeMe  * tc).toFixed(2)) : 0, { shouldValidate: false });
                setValue(`detalles.${i}.haber` as any, haberMe > 0 ? Number((haberMe * tc).toFixed(2)) : 0, { shouldValidate: false });
            });
        }, [meMontosKey, tipoCambioWatch, esMultiCuenta]);

      const totalDebe = useMemo(() =>
            (detallesWatch ?? []).reduce((acc, d, i) => {
                const esExtranjera = cuentasEnDolares[i];
                const monto = esExtranjera ? Number(d?.debeMe ?? 0) : Number(d?.debe ?? 0);
                if (monto === 0) return acc;
                const tc = esExtranjera ? Number(tipoCambioWatch ?? 1) : 1;
                return acc + monto * tc;
            }, 0),
            [detallesWatch, tipoCambioWatch, cuentasEnDolares]
        );

        const totalHaber = useMemo(() =>
            (detallesWatch ?? []).reduce((acc, d, i) => {
                const esExtranjera = cuentasEnDolares[i];
                const monto = esExtranjera ? Number(d?.haberMe ?? 0) : Number(d?.haber ?? 0);
                if (monto === 0) return acc;
                const tc = esExtranjera ? Number(tipoCambioWatch ?? 1) : 1;
                return acc + monto * tc;
            }, 0),
            [detallesWatch, tipoCambioWatch, cuentasEnDolares]
        );

        const totalDebeMe = useMemo(() =>
            (detallesWatch ?? []).reduce((acc, d, i) =>
                cuentasEnDolares[i] ? acc + Number(d?.debeMe ?? 0) : acc, 0),
            [detallesWatch, cuentasEnDolares]
        );

        const totalHaberMe = useMemo(() =>
            (detallesWatch ?? []).reduce((acc, d, i) =>
                cuentasEnDolares[i] ? acc + Number(d?.haberMe ?? 0) : acc, 0),
            [detallesWatch, cuentasEnDolares]
        );

      const canSubmit = useMemo(() => {
            if (!esMultiCuenta) return Number(montoWatch) > 0;

            const cuentasConMonto = (detallesWatch ?? []).filter((d, i) =>
                cuentasEnDolares[i]
                    ? Number(d?.debeMe) > 0 || Number(d?.haberMe) > 0
                    : Number(d?.debe) > 0 || Number(d?.haber) > 0
            );
            const tieneDebeConMonto = (detallesWatch ?? []).some((d, i) =>
                cuentasEnDolares[i] ? Number(d?.debeMe) > 0 : Number(d?.debe) > 0
            );
            const tieneHaberConMonto = (detallesWatch ?? []).some((d, i) =>
                cuentasEnDolares[i] ? Number(d?.haberMe) > 0 : Number(d?.haber) > 0
            );
            const tieneMinDos = cuentasConMonto.length >= 2;
            // const tieneDebeConMonto = (detallesWatch ?? []).some(d => Number(d?.debe) > 0);
            // const tieneHaberConMonto = (detallesWatch ?? []).some(d => Number(d?.haber) > 0);
            const totalCuadra = Math.abs(totalDebe - totalHaber) < 0.01;

            return tieneMinDos && tieneDebeConMonto && tieneHaberConMonto && totalCuadra;
        }, [esMultiCuenta, detallesWatch, montoWatch, totalDebe, totalHaber]);

       

      useEffect(() => {
          if (!tipoCambioActivo) {
              setValue("tipoCambio", 1, { shouldValidate: true });
          }
      }, [tipoCambioActivo]);

      const { mutate, isPending } = useMutation({
          mutationFn: registrarMovimientoContable,
          onSuccess: (response) => {
              const numero = String(response.data.numberComprobante).padStart(6, "0");

              toast.success(`Comprobante ${ numero } generado`);
              queryClient.invalidateQueries({ queryKey: ["get-movimientos-contables"] });
              onClose();
          },
          onError: (error: any) => {
              const message = error?.response?.data?.message || error?.message || "No se puede ejecutar el motor contable";

              setErrorMessage(message);
          }
      });

      const onSubmit = (data: RegistrarMovimeintoContableSchema) => {
          setErrorMessage("");

          const trxCodigo = Number(String(data.transaccion).split("|")[0]);
          const trx = transaccionList.find((item: any) => item.value === data.transaccion);
          const monedaRequest = reglas.find(r => r.moneda && r.moneda !== 1)?.moneda ?? 1;

          if (esMultiCuenta) {
              const detallesFiltrados = (data.detalles ?? [])
                .flatMap((d, i) => {
                    const esExtranjera = cuentasEnDolares[i];
                    const debe  = esExtranjera ? Number(d.debeMe  ?? 0) : Number(d.debe  ?? 0);
                    const haber = esExtranjera ? Number(d.haberMe ?? 0) : Number(d.haber ?? 0);
                    const entries: { cuenta: string; tipo: string; monto: number; moneda: any }[] = [];
                    if (debe  > 0) entries.push({ cuenta: d.cuenta ?? "", tipo: "D", monto: debe,  moneda: reglas[i]?.moneda });
                    if (haber > 0) entries.push({ cuenta: d.cuenta ?? "", tipo: "H", monto: haber, moneda: reglas[i]?.moneda });
                    return entries;
                });

              mutate({
                  patrimonio: data.patrimonio,
                  trxCodigo,
                  trxNombre: trx?.descripcion ?? trx?.label ?? "",
                  moneda: monedaRequest,
                  referencia: Number(data.referencia),
                  descripcion: data.descripcion,
                  tipoCambio: Number(data.tipoCambio),
                  fechaIngreso: data.fechaIngreso,
                  detalles: detallesFiltrados
              });
          } else {
              mutate({
                  patrimonio: data.patrimonio,
                  trxCodigo,
                  trxNombre: trx?.descripcion ?? trx?.label ?? "",
                  moneda: monedaRequest,
                  monto: Number(data.monto),
                  referencia: Number(data.referencia),
                  descripcion: data.descripcion,
                  tipoCambio: Number(data.tipoCambio),
                  fechaIngreso: data.fechaIngreso
              });
          }
      };

      return {
          control,
          handleSubmit: handleSubmit(onSubmit),
          isValid,
          isPending,
          errorMessage,

          transaccionList,
          filteredTransacciones,
          searchTransaccion,
          handleSearchTransaccion,
          isFetchingTransacciones,

          fields,
          reglas,
          esMultiCuenta,
          isFetchingConfig,
          tipoCambioActivo,
          canSubmit,

          totalDebe,
            totalHaber,
            isFetchingReferencia,
            cuentasEnDolares,
            detallesWatch,
            tipoCambioWatch,
            totalDebeMe,
            totalHaberMe
      }

  }