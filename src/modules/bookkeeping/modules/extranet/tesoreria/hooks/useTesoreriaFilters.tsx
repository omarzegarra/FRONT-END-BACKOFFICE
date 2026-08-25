import { useEffect, useState } from "react"
import httpClient from "@global/providers/HttpProvider/http.service"

export const useTesoreriaFilters = () => {

  const [patrimonios, setPatrimonios] = useState<any[]>([])
  const [patrimonioSelected, setPatrimonioSelected] = useState<any>(null)

  const [cuentas, setCuentas] = useState<any[]>([])
  const [cuentaSelected, setCuentaSelected] = useState<any>(null)

  const [resumen, setResumen] = useState<any>(null)

  const [loadingCuentas, setLoadingCuentas] = useState(false)

  const [fechaInicio, setFechaInicio] = useState<string | null>(null)
  const [fechaFin, setFechaFin] = useState<string | null>(null)

  const [saldoProvisionado, setSaldoProvisionado] = useState<any>(null)

  const loadPatrimonios = async () => {

    try {

      const response = await httpClient("st-provisiones/api/permisos/findEmpPatrim", {
        method: "get"
      })

      const responseData = response as any

      const data = Array.isArray(responseData)
        ? responseData
        : (responseData?.lista || responseData?.body?.lista || [])

      const mapped = data.map((e: any) => {

        const codigo = e.codemp || e.codigo || e.id || ''
        const libreria = e.libreria || ''
        const nombre = e.nomemp || e.nombre || ''
        const raw = e.libreria ?? "";
        const numericPart = raw.replace(/^PATRIM/, "");

        return {
          value: codigo,
          label: `${libreria.replace('PATRIM', '') || codigo} - ${nombre || `Empresa ${codigo}`}`,
          codLib: libreria,
          fideicomisoId: Number(numericPart)
        }

      })

      setPatrimonios(mapped)

    } catch (error) {
      setPatrimonios([])
    }
  }

  const handleSelectPatrimonio = async (option: any) => {

    setPatrimonioSelected(option)
    setCuentaSelected(null)
    setResumen(null)

    if (!option) return

    setLoadingCuentas(true)

    try {

      const cleanSchema = option.codLib.replace(/\s+/g, '').toUpperCase()

      const cuentasResponse = await httpClient(`st-provisiones/api/cuentas-bancarias?schema=${cleanSchema}`, {
        method: "get"
      })

      const cuentasRaw = cuentasResponse as any

      const cuentasData = Array.isArray(cuentasRaw)
        ? cuentasRaw
        : (cuentasRaw?.body?.lista || cuentasRaw?.body || cuentasRaw?.lista || [])

      const cuentasTransformadas = cuentasData.map((c: any) => ({
        value: c.cuentaBancaria || '',
        label: c.cuentaBancaria || '',
        numero: c.cuentaBancaria || '',
        codigoBanco: Number(c.codigoBanco),
        tipo: '',
        moneda: c.moneda || '',
        monedaLabel: c.moneda === '$' ? 'USD' : 'SOL',
        saldoDisponible: c.saldoDisponible || 0
      }))

      setCuentas(cuentasTransformadas)

      const resumenResponse = await httpClient(
        `st-provisiones/api/cuentas-bancarias/resumen?schema=${cleanSchema}&codEmp=${option.value}`,
        {
          method: "get"
        }
      )

      const resumenRaw = resumenResponse as any

      const resumenData = resumenRaw?.body || resumenRaw

      setResumen(resumenData)

      const provisionadoResponse = await httpClient(
        `st-provisiones/api/provisiones/saldo-provisionado?fideicomisoId=${option.fideicomisoId}`,
        { method: "get" }
      )

      setSaldoProvisionado(provisionadoResponse)

    } catch (error) {
      setCuentas([])
      setResumen(null)
    } finally {
      setLoadingCuentas(false)
    }
  }

  const cargarResumen = async (option: any) => {

    if (!option) return

    const cleanSchema =
      option.codLib
        .replace(/\s+/g, '')
        .toUpperCase()

    const resumenResponse = await httpClient(
      `st-provisiones/api/cuentas-bancarias/resumen?schema=${cleanSchema}&codEmp=${option.value}`,
      {
        method: "get"
      }
    )

    const resumenRaw = resumenResponse as any

    const resumenData =
      resumenRaw?.body || resumenRaw

    setResumen(resumenData)

    const provisionadoResponse = await httpClient(
      `st-provisiones/api/provisiones/saldo-provisionado?fideicomisoId=${option.fideicomisoId}`,
      {
        method: "get"
      }
    )

    setSaldoProvisionado(provisionadoResponse)
  }

  const limpiar = () => {
    setPatrimonioSelected(null)
    setCuentaSelected(null)
    setFechaInicio(null)
    setFechaFin(null)
    setCuentas([])
    setResumen(null)
  }

  useEffect(() => {
    loadPatrimonios()
  }, [])

  return {
    patrimonios,
    patrimonioSelected,
    handleSelectPatrimonio,

    cuentas,
    cuentaSelected,
    setCuentaSelected,

    resumen,
    loadingCuentas,
    fechaInicio,
    setFechaInicio,
    fechaFin,
    setFechaFin,
    limpiar,
    saldoProvisionado,
    cargarResumen
  }
}