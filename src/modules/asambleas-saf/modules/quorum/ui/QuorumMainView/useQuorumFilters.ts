import { useForm } from "react-hook-form"
import { QuorumReqSchema, quorumReqSchema } from "../../schema/quorum.schema"
import { yupResolver } from "@hookform/resolvers/yup"
import { useGetQuorumHistory } from "../../hooks/useGetQuorumHistory"
import { useGetFondosOpeAlCierre } from "modules/asambleas-saf/hooks/useGetFondosOpeAlCierre"
import { useQuorumContext } from "modules/asambleas-saf/modules/quorum/provider/QuorumProvider"
import { useEffect } from "react"
import { INITIAL_VALUES_PAGINATION } from "modules/asambleas-saf/modules/setup-admin/const"

export const useQuorumFilters = () => {

    const { setQuorumFilterBody, setUrlSearchPagParams } = useQuorumContext();

    const { control, handleSubmit } = useForm<QuorumReqSchema>({
        defaultValues: {codFon: "", fCierre: ""},
        mode: "all",
        resolver: yupResolver(quorumReqSchema)
    })

    const { listFondosOpe, isFetchingListFondos, refetch } = useGetFondosOpeAlCierre(null);

    const onSubmit = (req: QuorumReqSchema) => {
        setQuorumFilterBody({
            ...req
        })

        setUrlSearchPagParams(INITIAL_VALUES_PAGINATION)
    }

    useEffect(() => {
        refetch()
    }, [])

    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        listFondosOpe,
        isFetchingListFondos
    }
}