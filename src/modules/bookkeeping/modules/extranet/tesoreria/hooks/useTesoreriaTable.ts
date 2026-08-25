import { useEffect, useState } from "react"
import { RegistrarRow } from "../interfaces/tesoreria.interface"
import { listarInstrucciones } from "../service/tesoreria.service"
import { mapToRegistrarRow } from "../mapper/RegistrarRowMapper"

export const useTesoreriaTable = () => {

  const [rows, setRows] = useState<RegistrarRow[]>([])
  const [selected, setSelected] = useState<string[]>([])
  const [page,setPage] = useState(1)
  const [rowsPerPage,setRowsPerPage] = useState(5)

  const getKey = (r: RegistrarRow) => `${r.id}-${r.fideicomisoId}`

  const fetchData = async (filters: any) => {
    const data = await listarInstrucciones({
      fideicomisoId: filters.fideicomisoId,
      nroCuenta: filters.nroCuenta,
      fechaInicio: filters.fechaInicio,
      fechaFin: filters.fechaFin
    })

    setRows(mapToRegistrarRow(data))
    setPage(1)
    setSelected([])
  }

  useEffect(()=>{
    fetchData({})
  },[])

  const toggleSelect = (key: string) => {
    setSelected(prev =>
    prev.includes(key)
        ? prev.filter(i => i !== key)
        : [...prev, key]
    )
  }

  const toggleSelectAll = () => {
    const visibleKeys = rows.map(getKey)

    const allSelected = visibleKeys.every(k => selected.includes(k))

    if (allSelected) {
      setSelected(prev => prev.filter(k => !visibleKeys.includes(k)))
    } else {
      setSelected(prev => [...new Set([...prev, ...visibleKeys])])
    }
  }

  const totalSoles = rows
    .filter(r => r.moneda === "Soles")
    .reduce((acc, r) => acc + r.monto, 0)

  const totalDolares = rows
    .filter(r => r.moneda === "Dólares")
    .reduce((acc, r) => acc + r.monto, 0)

  const start = (page - 1) * rowsPerPage
  const end = start + rowsPerPage

  const paginatedRows = rows.slice(start,end)

  const totalPages = Math.ceil(rows.length / rowsPerPage)

  return {
    rows: paginatedRows,
    allRows: rows, 
    selected,
    setSelected,
    toggleSelect,
    toggleSelectAll,
    totalSoles,
    totalDolares,
    page,
    setPage,
    rowsPerPage,
    setRowsPerPage,
    totalRows: rows.length,
    totalPages,
    fetchData,
    getKey 
  }
}