import { useEffect, useState } from "react"
import { ReglaCuentaResponse, TipoDocumentoResponse } from "../interfaces/registrar.interface"
import { listarBancos, listarTiposCuenta, listarTiposDocumento, obtenerReglaCuenta, buscarDni, buscarRuc } from "../service/registrar.service"

export const useStepBeneficiario = () => {

  const [form, setForm] = useState<any>({
    banco: null,
    tipoCuenta: null,
    cuenta: "",
    cci: "",
    moneda: null,
    importe: "",
    tipoDocumento: null,
    numeroDocumento: "",
    titular: ""
  })

  const [beneficiarios, setBeneficiarios] = useState<any[]>([])

  const [bancos, setBancos] = useState<any[]>([])
  const [tiposCuenta, setTiposCuenta] = useState<any[]>([])
  const [tiposDocumento, setTiposDocumento] = useState<any[]>([])

  const [reglaCuenta, setReglaCuenta] = useState<ReglaCuentaResponse | null>(null)
  const [tipoDocumentoSelected, setTipoDocumentoSelected] = useState<TipoDocumentoResponse | null>(null)
  const [loadingDoc, setLoadingDoc] = useState(false)
  const [docCache] = useState(new Map<string, string>())
  const [titularBloqueado, setTitularBloqueado] = useState(false)

  useEffect(() => {

    const loadCatalogos = async () => {

      const [bancosRes, tiposRes, tiposDocRes] = await Promise.all([
        listarBancos(),
        listarTiposCuenta(),
        listarTiposDocumento()
      ])

      setBancos(
        bancosRes.map((b:any) => ({
          value: b.id,
          label: b.nombre,
          codigo: b.codigo
        }))
      )

      setTiposCuenta(
        tiposRes.map((t:any) => ({
          value: t.codigo,
          label: t.nombre
        }))
      )

      setTiposDocumento(
        tiposDocRes.map((t:any) => ({
          codigo: t.codigo,
          value: t.codigo,
          label: t.descripcion,
          longitudMin: t.longitudMin,
          longitudMax: t.longitudMax
        }))
      )
    }

    loadCatalogos()

  }, [])

  useEffect(() => {

    if (!form.banco || !form.tipoCuenta) {
      setReglaCuenta(null)
      return
    }

    const loadRegla = async () => {

      const regla = await obtenerReglaCuenta(
        form.banco.value,
        form.tipoCuenta.value
      )

      setReglaCuenta(regla)

      setForm((prev:any)=>({
        ...prev,
        cuenta: ""
      }))
    }

    loadRegla()

  }, [form.banco, form.tipoCuenta])

  const handleChange = (field:string,value:any)=>{

    if(field === "tipoDocumento"){
      setTipoDocumentoSelected(value)

      setForm((prev:any)=>({
        ...prev,
        tipoDocumento: value,
        numeroDocumento: "",
        titular: ""
      }))
      setTitularBloqueado(false)
      return
    }

    if(field === "numeroDocumento"){
      setTitularBloqueado(false)

      setForm((prev:any)=>({
        ...prev,
        numeroDocumento: value,
        titular: ""
      }))
      return
    }


    setForm((prev:any)=>({
      ...prev,
      [field]: value
    }))
  }

  useEffect(() => {

  const buscar = async () => {

    if (!tipoDocumentoSelected || !form.numeroDocumento) return

    const codigo = tipoDocumentoSelected.codigo
    const numero = form.numeroDocumento
    const len = numero.length

    if (
      (codigo === "1" && len !== 8) ||
      (codigo === "6" && len !== 11)
    ) return

    if (docCache.has(numero)) {
      setForm((prev:any)=>({
        ...prev,
        titular: docCache.get(numero)
      }))
      setTitularBloqueado(true)
      return
    }

    try {
      setLoadingDoc(true)

      let nombre = ""

      if (codigo === "1") {
        const res = await buscarDni(numero)
        nombre = res.nombreCompleto
      }

      if (codigo === "6") {
        const res = await buscarRuc(numero)
        nombre = res.razonSocial
      }

      if (nombre) {
        docCache.set(numero, nombre)

        setForm((prev:any)=>({
          ...prev,
          titular: nombre
        }))
        setTitularBloqueado(true)
      } else {
        setForm((prev:any)=>({
          ...prev,
          titular: ""
        }))
        setTitularBloqueado(false)
      }

    } catch (e) {
      console.error("Error buscando documento", e)

      setForm((prev:any)=>({
        ...prev,
        titular: ""
      }))
      setTitularBloqueado(false)
    } finally {
      setLoadingDoc(false)
    }
  }

  const timeout = setTimeout(buscar, 400) // debounce

  return () => clearTimeout(timeout)

}, [form.numeroDocumento, tipoDocumentoSelected])

  const formatImporte = (value:string) => {
    const limpio = value.replace(/[^\d.]/g, '')
    const partes = limpio.split('.')

    const entero = partes[0]
    const decimal = partes[1]

    const enteroFormateado = Number(entero || 0).toLocaleString('es-PE')

    if (decimal !== undefined) {
      return `${enteroFormateado}.${decimal.slice(0,2)}`
    }

    return enteroFormateado
  }
  const cuentaValida =
    reglaCuenta &&
    form.cuenta.length === reglaCuenta.nroCaracteres

  const documentoValido = (() => {

    if (!tipoDocumentoSelected || !form.numeroDocumento) return false

    const len = form.numeroDocumento.length
    const min = tipoDocumentoSelected.longitudMin
    const max = tipoDocumentoSelected.longitudMax

    if (len < min) return false
    if (max && len > max) return false

    return true
  })()

  const isValid =
    form.banco &&
    form.tipoCuenta &&
    cuentaValida &&
    form.moneda &&
    form.importe &&
    form.tipoDocumento &&
    documentoValido &&
    form.titular

  const agregar = () => {

    if (!isValid) return

    const nuevo = {
      bancoId: form.banco.value,
      banco: form.banco.label,
      tipoCuentaCodigo: form.tipoCuenta.value,
      tipoCuenta: form.tipoCuenta.label,
      cuenta: form.cuenta,
      cci: form.cci,
      moneda: form.moneda.label,
      importe: Number(form.importe.replace(/,/g,'')),
      tipoDocumentoCodigo: form.tipoDocumento.value,
      tipoDocumento: form.tipoDocumento.label,
      numeroDocumento: form.numeroDocumento,
      titular: form.titular
    }

    const updated = [...beneficiarios, nuevo]

    setBeneficiarios(updated)

    setForm({
      banco: null,
      tipoCuenta: null,
      cuenta: "",
      cci: "",
      moneda: null,
      importe: "",
      tipoDocumento: null,
      numeroDocumento: "",
      titular: ""
    })
    setTitularBloqueado(false)
  }

  return {
    form,
    handleChange,
    formatImporte,

    bancos,
    tiposCuenta,
    tiposDocumento,
    reglaCuenta,

    beneficiarios,
    setBeneficiarios,

    isValid,
    loadingDoc,
    titularBloqueado,
    agregar
  }
}
