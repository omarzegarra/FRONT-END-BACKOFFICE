import { useState } from "react"

export const useSelectTableRows = () => {

  const [selectRow, setSelectRow] = useState([]);

  const handleSelectRow = (id:number) => {


    setSelectRow((prev) => 
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  };

  return {
    selectRow,
    handleSelectRow,
  }
}
