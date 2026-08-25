import { useState } from "react"
import httpClient from "@global/providers/HttpProvider/http.service"
import { listarCategorias, listarEntidades } from "../service/registrar.service"

export const useStepCuentaCargo = () => {

  const [patrimonios, setPatrimonios] = useState<any[]>([])
  const [patrimonioSelected, setPatrimonioSelected] = useState<any>(null)

  const [cuentas, setCuentas] = useState<any[]>([])
  const [cuentaSelected, setCuentaSelected] = useState<any>(null)

  const [monto, setMonto] = useState("")

  const [loadingCuentas, setLoadingCuentas] = useState(false)

  const [categorias, setCategorias] = useState<any[]>([])
  const [entidades, setEntidades] = useState<any[]>([])

  const [loadingCategorias, setLoadingCategorias] = useState(false)
  const [loadingEntidades, setLoadingEntidades] = useState(false)

  const loadPatrimonios = async () => {
    const response = await httpClient("st-provisiones/api/permisos/findEmpPatrim", {
      method: "get"
    })

    const responseData = response as any

    const data = Array.isArray(responseData)
    ? responseData
    : (responseData?.lista || responseData?.body?.lista || [])

    /*const mapped = data.map((e:any) => ({
      value: e.codemp,
      label: `${e.libreria?.replace('PATRIM','')} - ${e.nomemp}`,
      codLib: e.libreria,
      fideicomisoId: Number(e.libreria?.replace('PATRIM',''))
    }))*/

    const mapped = data.map((e: any) => {
      const raw = e.libreria ?? "";
      const numericPart = raw.replace(/^PATRIM/, "");

      return {
        value: e.codemp,
        label: `${numericPart} - ${e.nomemp}`,
        codLib: raw,
        fideicomisoId: Number(numericPart) || 0
      };
    });

    setPatrimonios(mapped)
  }

  const handleSelectPatrimonio = async (option:any) => {

    setPatrimonioSelected(option)
    setCuentaSelected(null)

    if (!option) {
      setCuentas([])
      return []
    }

    setLoadingCuentas(true)

    try {

      const schema = option.codLib.replace(/\s+/g, '').toUpperCase()

      const cuentasResponse = await httpClient(`st-provisiones/api/cuentas-bancarias?schema=${schema}`, {
        method: "get"
      })

      const cuentasRaw = cuentasResponse as any

      const cuentasData = Array.isArray(cuentasRaw)
        ? cuentasRaw
        : (cuentasRaw?.body?.lista || cuentasRaw?.body || cuentasRaw?.lista || [])

      const mapped = cuentasData.map((c:any) => ({
        value: c.cuentaBancaria,
        numero: c.cuentaBancaria,
        nombreBanco: c.nombreBanco,
        codigoBanco: Number(c.codigoBanco),
        moneda: c.moneda === 'S/' ? 'SOL' : 'USD',
        codigoCuenta: Number(c.codigoCuenta)
      }))

      setCuentas(mapped)

      return mapped

    } finally {
      setLoadingCuentas(false)
    }
  }

  const loadCategorias = async () => {

    setLoadingCategorias(true)

    try {

      const data = await listarCategorias()

      const mapped = data.map((c:any) => ({
        value: c.id,
        label: c.nombre
      }))

      setCategorias(mapped)

    } finally {
      setLoadingCategorias(false)
    }
  }

  const loadEntidades = async (tipoPagoId:number, categoriaId?:number) => {

    setLoadingEntidades(true)

    try {

      const data = await listarEntidades(tipoPagoId, categoriaId)

      const mapped = data.map((e:any) => ({
        value: e.id,
        label: e.nombreRazonSocial,
        ruc: e.numeroDocumento,
        tipoDocumento: e.tipoDocumento,
        codigoBanco: e.codigoBanco,
        nroCuenta: e.nroCuenta
      }))

      setEntidades(mapped)

    } finally {
      setLoadingEntidades(false)
    }
  }

  return {
    patrimonios,
    patrimonioSelected,
    handleSelectPatrimonio,

    cuentas,
    cuentaSelected,
    setCuentaSelected,

    monto,
    setMonto,

    loadingCuentas,

    loadPatrimonios,
    categorias,
    entidades,
    loadingCategorias,
    loadingEntidades,
    loadCategorias,
    loadEntidades
  }
}
