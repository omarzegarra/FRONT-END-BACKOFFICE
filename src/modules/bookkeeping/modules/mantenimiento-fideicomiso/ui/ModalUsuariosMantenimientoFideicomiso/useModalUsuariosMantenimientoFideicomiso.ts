import { yupResolver } from "@hookform/resolvers/yup"
import { IRol } from "modules/bookkeeping/modules/preficha/interface/pre-cliente-request.interface";
import { getRoles } from "modules/bookkeeping/modules/preficha/service/preficha-fideicomiso.service";
import { useCallback, useEffect, useMemo, useState } from "react";
import { deleteUsuarioParticipe, getUsuarioParticipe, getUsuarios, registrarFides } from "../../service/mantenimiento-fideicomiso.service";
import { IDeleteFidesRequest, IRegistrarFidesRequest, IUsuario } from "../../interface/mantenimiento-fideicomiso.interface";
import { usuarioParticipeSchema, UsuarioParticipeSchemaType } from "../../schema/filter-usuario-participe.schema";
import { useForm } from "react-hook-form";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useLoaderStore } from "@global/store/loader/useLoader";

export const useModalUsuariosMantenimientoFideicomiso = (
    onClose?: () => void,
    companyCode?: number,
    open?: boolean
) => {

    const { control, handleSubmit, reset, formState: { isValid } } = useForm<UsuarioParticipeSchemaType>({
        resolver: yupResolver(usuarioParticipeSchema),
        mode: "onChange",
        defaultValues: {
            usuarioParticipe: "",
            ordenValidador: "",
            rol: ""
        }
    });

    const queryClient = useQueryClient();

    const [usuarios, setUsuarios] = useState<IUsuario[]>([]);
    const [isFetchingUsuario, setIsFetchingUsuario] = useState(false);
    const [searchUsuario, setSearchUsuario] = useState("");

    const [roles, setRoles] = useState<IRol[]>([]);
    const [isFetchingRol, setIsFetchingRol] = useState(false);
    const [searchRol, setSearchRol] = useState("");

    const [isSubmitting, setIsSubmitting] = useState(false);

    const setLoader = useLoaderStore((state) => state.setLoader);

    const { data: dataTable = [], isFetching: isFetchingDataTable } = useQuery({
        queryKey: ["get-usuario-participe", companyCode],
        queryFn: async () => {
            const response = await getUsuarioParticipe(String(companyCode));
            return response.lista ?? [];
        },
        enabled: !!open && !!companyCode,
        initialData: []
    });

    const { parentRef, virtualizer } = useVirtualizedRows({
        items: dataTable,
        estimateSize: 200
    });

    const onSubmit = async (data: UsuarioParticipeSchemaType) => {
        setLoader(true);
        setIsSubmitting(true);
        try {
            const body: IRegistrarFidesRequest = {
                intIdProp: Number(companyCode),
                strTipoFide: typeof data.rol === "object"? (data.rol as { value: string }).value: String(data.rol),
                intIdCliente: typeof data.usuarioParticipe === "object"? Number((data.usuarioParticipe as { value: string }).value): Number(data.usuarioParticipe),
                strUsuarioReg: "OPERACIONES1",
                orden_validador: typeof data.ordenValidador === "object"? Number((data.ordenValidador as { value: string }).value): Number(data.ordenValidador),
            };

            await registrarFides(body);

            queryClient.invalidateQueries({
                queryKey: ["get-usuario-participe", companyCode]
            });

            reset();
        } catch (error) {
            console.error("Error al registrar:", error);
        } finally {
            setIsSubmitting(false);
            setLoader(false);
        }
    };

    const eliminarUsuarioParticipe = async (clientId: string, descripcion: string) => {
        setLoader(true);
        try {
            const body: IDeleteFidesRequest = {
                codCliente: clientId,
                codProp: String(companyCode),
                tipoFide: descripcion
            };
            await deleteUsuarioParticipe(body);
            queryClient.invalidateQueries({
                queryKey: ["get-usuario-participe", companyCode]
            });
            reset();
        } catch (error) {
            console.error("Error al eliminar: ", error);
        } finally {
            setLoader(false);
        }
    }

    useEffect(() => {
        const fetchUsuarios = async () => {
            setIsFetchingUsuario(true);
            try {
                const response = await getUsuarios();
                setUsuarios(response.lista ?? []);
            } catch (error) {
                console.error("Error fetching usuarios: ", error);
                setUsuarios([]);
            } finally {
                setIsFetchingUsuario(false);
            }
        };
        if (open && usuarios.length === 0) {
            fetchUsuarios();
        }
    }, [open]);

    useEffect(() => {
        const fetchRoles = async () => {
            setIsFetchingRol(true);
            try {
                const response = await getRoles();
                setRoles(response.lista ?? []);
            } catch (error) {
                console.error("Error fetching roles:", error);
                setRoles([]);
            } finally {
                setIsFetchingRol(false);
            }
        };
        if (open && roles.length === 0) {
            fetchRoles();
        }
    }, [open]);

    const rolList = useMemo(() => {
        return roles.map((emp) => ({
            label: emp.descrip ?? "",
            value: emp.codROl ?? "",
        }));
    }, [roles]);

    const usuarioList = useMemo(() => {
        return usuarios.map((emp) => ({
            label: [
                emp.nombres?.trim(),
                emp.apellidopaterno?.trim(),
                emp.apellidomaterno?.trim()
            ]
                .filter(Boolean)
                .join(" "),
            value: emp.codCli ?? ""
        }));
    }, [usuarios]);

    const filteredRol = useMemo(() => {
        if (searchRol.length < 2) return rolList;
        const query = searchRol.toLowerCase();
        return rolList.filter((item) =>
            item.label.toLowerCase().includes(query)
        );
    }, [searchRol, rolList]);

    const filteredUsuario = useMemo(() => {
        if (searchUsuario.length < 2) return usuarioList;
        const query = searchUsuario.toLowerCase();
        return usuarioList.filter((item) => item.label.toLowerCase().includes(query));
    }, [searchUsuario, usuarioList]);

    const handleSearchRol = useCallback((value: string) => {
        setSearchRol(value);
    }, []);

    const handleSearchUsuario = useCallback((value: string) => {
        setSearchUsuario(value);
    }, []);

    return {
        parentRef,
        virtualizer,
        isFetchingDataTable,
        dataTable,
        control,
        handleSubmit: handleSubmit(onSubmit),
        searchUsuario,
        filteredUsuario,
        usuarioList,
        handleSearchUsuario,
        isFetchingUsuario,
        searchRol,
        filteredRol,
        rolList,
        handleSearchRol,
        isFetchingRol,
        isValid,
        isSubmitting,
        eliminarUsuarioParticipe
    };
};