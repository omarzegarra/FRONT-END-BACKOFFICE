import { yupResolver } from "@hookform/resolvers/yup"
import { useForm } from "react-hook-form"
import { prefichaSchema, PrefichaSchemaType } from "../../schema/new-preficha.schema";
import { useCallback, useEffect, useMemo, useState } from "react";
import { IDepartamento, IEmpresa, IPreClienteRequest, IRol } from "../../interface/pre-cliente-request.interface";
import { createPreCliente, getDepartamentosList, getDistritosList, getEmpresasList, getPaisesList, getProvinciasList, getRoles, obtenerPersonaReniec, updatePreCliente } from "../../service/preficha-fideicomiso.service";
import { IDistrito, IPais, IProvincia } from "modules/bookkeeping/modules/operaciones-fideicomiso/interface/operaciones-fideicomiso.interface";
import { useQueryClient } from "@tanstack/react-query";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";

export const useModalNuevaPrefichaFideicomiso = (
    onClose?: () => void, 
    assetToEdit?: any,
    open?: boolean
) => {

    const { control, handleSubmit, reset, setValue, watch, formState: { isValid, errors } } = useForm<PrefichaSchemaType>({
        resolver: yupResolver(prefichaSchema),
        mode: "onChange",
        defaultValues: {
            documentoNumero: "",
            apellidoPaterno: "",
            apellidoMaterno: "",
            nombre: "",
            telefono: "",
            celular: "",
            email: "",
            paisNacionalidad: "",
            paisDomicilio: "",
            departamento: "",
            provincia: "",
            distrito: "",
            direccion: "",
            fideicomiso: "",
            ordenValidador: "",
            rol: ""
        }
    });

    // Estados
    const [ paisesNacionalidad, setPaisesNacionalidad ] = useState<IPais[]>([]);
    const [ isFetchingPaisesNacionalidad, setIsFetchingPaisesNacionalidad ] = useState(false);
    const [ searchPaisesNacionalidad, setSearchPaisesNacionalidad ] = useState("");

    const [ paisesDomicilio, setPaisesDomicilio ] = useState<IPais[]>([]);
    const [ isFetchingPaisesDomicilio, setIsFetchingPaisesDomicilio ] = useState(false);
    const [ searchPaisesDomicilio, setSearchPaisesDomicilio ] = useState("");
    const [ selectedPaisDomicilioId, setSelectedPaisDomicilioId ] = useState("");

    const [ empresas, setEmpresas ] = useState<IEmpresa[]>([]);
    const [ isFetchingFideicomiso, setIsFetchingFideicomiso ] = useState(false);
    const [ searchFideicomiso, setSearchFideicomiso ] = useState("");

    const [ departamentos, setDepartamentos ] = useState<IDepartamento[]>([]);
    const [ isFetchingDepartamento, setIsFetchingDepartamento ] = useState(false);
    const [ searchDepartamento, setSearchDepartamento ] = useState("");
    const [ selectedDepartamentoId, setSelectedDepartamentoId ] = useState("");

    const [ provincias, setProvincias ] = useState<IProvincia[]>([]);
    const [ isFetchingProvincia, setIsFetchingProvincia ] = useState(false);
    const [ searchProvincia, setSearchProvincia ] = useState("");
    const [ selectedProvinciaId, setSelectedProvinciaId ] = useState("");
    const [selectedDistritoId, setSelectedDistritoId] = useState("");

    const [ distritos, setDistritos ] = useState<IDistrito[]>([]);
    const [ isFetchingDistrito, setIsFetchingDistrito ] = useState(false);
    const [ searchDistrito, setSearchDistrito ] = useState("");

    const [ roles, setRoles ] = useState<IRol[]>([]);
    const [ isFetchingRol, setIsFetchingRol ] = useState(false);
    const [ searchRol, setSearchRol ] = useState("");

    const [ isFetchingReniec, setIsFetchingReniec ] = useState(false);
    const [ isReniecFieldsLocked, setIsReniecFieldsLocked ] = useState(false);

    const queryClient = useQueryClient();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const setLoader = useLoaderStore((state) => state.setLoader);

    // Fetch con cache — solo pide si el array está vacío
    useEffect(() => {
        const fetchPaises = async () => {
            setIsFetchingPaisesNacionalidad(true);
            setIsFetchingPaisesDomicilio(true);
            try {
                const response = await getPaisesList();
                setPaisesNacionalidad(response.lista?? []);
                setPaisesDomicilio(response.lista?? []);
            } catch (error) {
                console.error("Error fetching paises: ", error);
                setPaisesNacionalidad([]);
                setPaisesDomicilio([]);
            } finally {
                setIsFetchingPaisesNacionalidad(false);
                setIsFetchingPaisesDomicilio(false);
            }
        };
        if (open && paisesNacionalidad.length === 0) {
            fetchPaises();
        }
    }, [open])

    useEffect(() => {
        const fetchEmpresas = async () => {
            setIsFetchingFideicomiso(true);
            try {
                const response = await getEmpresasList();
                setEmpresas(response.lista ?? []);
            } catch (error) {
                console.error("Error fetching empresas:", error);
                setEmpresas([]);
            } finally {
                setIsFetchingFideicomiso(false);
            }
        };
        if (open && empresas.length === 0) {
            fetchEmpresas();
        }
    }, [open]);

    useEffect(() => {
        const fetchDepartamentos = async () => {
            setIsFetchingDepartamento(true);
            try {
                const response = await getDepartamentosList(selectedPaisDomicilioId);
                setDepartamentos(response.lista ?? []);
            } catch (error) {
                console.error("Error fetching departamentos:", error);
                setDepartamentos([]);
            } finally {
                setIsFetchingDepartamento(false);
            }
        };
        if (selectedPaisDomicilioId) {
            fetchDepartamentos();
        } else {
            setDepartamentos([]);
        }
    }, [selectedPaisDomicilioId]);

    useEffect(() => {
        const fetchProvincias = async () => {
            setIsFetchingProvincia(true);
            try {
                const response = await getProvinciasList(selectedDepartamentoId);
                setProvincias(response.lista ?? []);
            } catch (error) {
                console.error("Error fetching provincias:", error);
                setProvincias([]);
            } finally {
                setIsFetchingProvincia(false);
            }
        };
        if (selectedDepartamentoId) {
            fetchProvincias();
        } else {
            setProvincias([]);
        }
    }, [selectedDepartamentoId]);

    useEffect(() => {
        const fetchDistritos = async () => {
            setIsFetchingDistrito(true);
            try {
                const response = await getDistritosList(selectedProvinciaId);
                setDistritos(response.lista ?? []);
            } catch (error) {
                console.error("Error fetching distritos:", error);
                setDistritos([]);
            } finally {
                setIsFetchingDistrito(false);
            }
        };
        if (selectedProvinciaId) {
            fetchDistritos();
        } else {
            setDistritos([]);
        }
    }, [selectedProvinciaId]);

    useEffect(() => {
        const fetchRoles = async () => {
            setIsFetchingRol(true);
            try {
                const response = await getRoles();
                setRoles(response.lista ?? []);
            } catch (error) {
                console.error("Error fetching empresas:", error);
                setRoles([]);
            } finally {
                setIsFetchingRol(false);
            }
        };
        if (open && roles.length === 0) {
            fetchRoles();
        }
    }, [open]);

    // Cargar datos para edición
    useEffect(() => {
        if (open && assetToEdit) {
            const codPaisNac = assetToEdit.codPaisNac?.trim() ?? "";
            const codPais = assetToEdit.codPais?.trim() ?? "";
            const departamento = assetToEdit.codDpto?.trim() ?? "";
            const provincia = assetToEdit.codProv?.trim() ?? "";
            const distrito = assetToEdit.ubigeo?.trim() ?? "";
            const codlib = assetToEdit.codlib?.trim() ?? "";
            const codROl = String(assetToEdit.codROl ?? "").trim().padStart(5, "0");

            reset({
                documentoNumero: assetToEdit.numDoc ?? "",
                apellidoPaterno: assetToEdit.apePat ?? "",
                apellidoMaterno: assetToEdit.apeMat ?? "",
                nombre: assetToEdit.nombre ?? "",
                telefono: assetToEdit.telFijo ?? "",
                celular: assetToEdit.telCel ?? "",
                email: assetToEdit.correos ?? "",
                paisNacionalidad: codPaisNac,
                paisDomicilio: codPais,
                departamento,
                provincia,
                distrito,
                direccion: assetToEdit.dir ?? "",
                fideicomiso: codlib,
                ordenValidador: assetToEdit.ordenV?.toString()?.trim() ?? "",
                rol: codROl,
            });

            setSelectedPaisDomicilioId(codPais === "PE" ? "64" : "");
            setSelectedDepartamentoId(departamento);
            setSelectedProvinciaId(provincia);
            setSelectedDistritoId(distrito);
            setIsFetchingReniec(false);
            setIsReniecFieldsLocked(false);
        }
    }, [open, assetToEdit, reset]);

    // Limpiar formulario y búsquedas al cerrar
    useEffect(() => {
        if (!open) {
            reset();
            setSearchFideicomiso("");
            setSearchPaisesNacionalidad("");
            setSearchPaisesDomicilio("");
            setSelectedPaisDomicilioId("");
            setSearchDepartamento("");
            setSelectedDepartamentoId("");
            setSearchProvincia("");
            setSelectedProvinciaId("");
            setSearchDistrito("");
            setSearchRol("");
            setIsFetchingReniec(false);
            setIsReniecFieldsLocked(false);
        }
    }, [open, reset]);

    // Listas transformadas a { label, value }
    const paisesNacionalidadList = useMemo(() => {
        return paisesNacionalidad.map((pais) => ({
            label: pais.nomPais.trim() ?? "",
            value: pais.codPais.trim() ?? "",
        }));
    }, [paisesNacionalidad]);

    const paisesDomicilioList = useMemo(() => {
        return paisesDomicilio.map((pais) => ({
            label: pais.nomPais.trim() ?? "",
            value: pais.codPais.trim() ?? "",
        }));
    }, [paisesDomicilio]);

    const fideicomisoList = useMemo(() => {                                                                                                                                                                                                                                    
        return empresas.map((emp) => {                                                                                                                                                                                                                                         
            const numeroLibreria = emp.libreria?.replace(/\D/g, "").trim();                                                                                                                                                                        
            const nombreEmpresa = emp.nomemp?.trim() || "";                                                                                                                                                                                                                    
                                                                                                                                                                                                                                                                                
            return {                                                                                                                                                                                                                                                           
                label: [numeroLibreria, nombreEmpresa].filter(Boolean).join(" - "),                                                                                                                                                                                              
                value: emp.codlib?.trim() ?? "",                                                                                                                                                                                                                               
            };                                                                                                                                                                                                                                                                 
        });                                                                                                                                                                                                                                                                    
    }, [empresas]); 

    const departamentoList = useMemo(() => {
        return departamentos.map((dep) => ({
            label: dep.descor?.trim() ?? "",
            value: dep.id.codtab?.substring(0, 2) ?? "",
        }));
    }, [departamentos]);

    const provinciaList = useMemo(() => {
        return provincias.map((prov) => ({
            label: prov.nombre?.trim() ?? "",
            value: prov.codtab?.substring(0, 4) ?? "",
            // value: prov.codtab?.trim() ?? "",
        }));
    }, [provincias]);

    const distritoList = useMemo(() => {
        return distritos.map((dist) => ({
            label: dist.nombre?.trim() ?? "",
            value: dist.codtab?.trim() ?? "",
        }));
    }, [distritos]);

    const rolList = useMemo(() => {
      return roles.map((rol) => ({
          label: rol.descrip?.trim() ?? "",
          value: String(rol.codROl ?? "").trim(),
      }));
  }, [roles]);

    useEffect(() => {
        if (!open || !assetToEdit || rolList.length === 0) return;

        const codROl = String(assetToEdit.codROl ?? "").trim().padStart(5, "0");
        const roleExists = rolList.some((item) => item.value === codROl);

        console.log("assetToEdit.codROl", String(assetToEdit.codROl ?? "").trim());
        console.log("rolList", rolList);

        if (roleExists) {
            setValue("rol", codROl, { shouldValidate: true });
        }
    }, [open, assetToEdit, rolList, setValue]);

    // Filtros de búsqueda
    const filteredPaisesNacionalidad = useMemo(() => {
        if (searchPaisesNacionalidad.length < 2) return paisesNacionalidadList;
        const query = searchPaisesNacionalidad.toLowerCase();
        return paisesNacionalidadList.filter((item) =>
            item.label.toLowerCase().includes(query)
        );
    }, [searchPaisesNacionalidad, paisesNacionalidadList]);

    const filteredPaisesDomicilio = useMemo(() => {
        if (searchPaisesDomicilio.length < 2) return paisesDomicilioList;
        const query = searchPaisesDomicilio.toLowerCase();
        return paisesDomicilioList.filter((item) =>
            item.label.toLowerCase().includes(query)
        );
    }, [searchPaisesDomicilio, paisesDomicilioList]);

    const filteredFideicomiso = useMemo(() => {
        if (searchFideicomiso.length < 2) return fideicomisoList;
        const query = searchFideicomiso.toLowerCase();
        return fideicomisoList.filter((item) =>
            item.label.toLowerCase().includes(query)
        );
    }, [searchFideicomiso, fideicomisoList]);

    const filteredDepartamento = useMemo(() => {
        if (searchDepartamento.length < 2) return departamentoList;
        const query = searchDepartamento.toLowerCase();
        return departamentoList.filter((item) =>
            item.label.toLowerCase().includes(query)
        );
    }, [searchDepartamento, departamentoList]);

    const filteredProvincia = useMemo(() => {
        if (searchProvincia.length < 2) return provinciaList;
        const query = searchProvincia.toLowerCase();
        return provinciaList.filter((item) =>
            item.label.toLowerCase().includes(query)
        );
    }, [searchProvincia, provinciaList]);

    const filteredDistrito = useMemo(() => {
        if (searchDistrito.length < 2) return distritoList;
        const query = searchDistrito.toLowerCase();
        return distritoList.filter((item) =>
            item.label.toLowerCase().includes(query)
        );
    }, [searchDistrito, distritoList]);

    const filteredRol = useMemo(() => {
        if (searchRol.length < 2) return rolList;
        const query = searchRol.toLowerCase();
        return rolList.filter((item) =>
            item.label.toLowerCase().includes(query)
        );
    }, [searchRol, rolList]);

    // Handlers
    const handleSearchPaisesNacionalidad = useCallback((value: string) => {
        setSearchPaisesNacionalidad(value);
    }, []);

    const handleSearchPaisesDomicilio = useCallback((value: string) => {
        setSearchPaisesDomicilio(value);
    }, []);

    const handleSearchFideicomiso = useCallback((value: string) => {
        setSearchFideicomiso(value);
    }, []);

    const handleSearchDepartamento = useCallback((value: string) => {
        setSearchDepartamento(value);
    }, []);

    const handleSearchProvincia = useCallback((value: string) => {
        setSearchProvincia(value);
    }, []);

    const handleSearchDistrito = useCallback((value: string) => {
        setSearchDistrito(value);
    }, []);

    const handleSearchRol = useCallback((value: string) => {
        setSearchRol(value);
    }, []);

    const onSubmit = async (data: PrefichaSchemaType) => {
        setLoader(true);
        setIsSubmitting(true);
        try {
            if (assetToEdit) {
                const payload = {
                    codPer: assetToEdit.codPer,
                    tipPer: assetToEdit.tipPer ?? "1",
                    tipCta: assetToEdit.tipCta ?? "1",
                    tipDoc: assetToEdit.tipDoc ?? "1 ",
                    codDoc: assetToEdit.codDoc ?? "1",
                    numDoc: data.documentoNumero ?? "",
                    apePat: data.apellidoPaterno ?? "",
                    apeMat: data.apellidoMaterno ?? "",
                    nombre: data.nombre ?? "",
                    razon: assetToEdit.razon ?? "",
                    codPaisNac: data.paisNacionalidad ?? "",
                    codPais: data.paisDomicilio ?? "",
                    digDpto: selectedPaisDomicilioId || "0",
                    ubigeo: data.distrito?.trim() || "",
                    dir: data.direccion ?? "",
                    telFijo: data.telefono ?? "",
                    telCel: data.celular ?? "",
                    correos: data.email ?? "",
                    ruc: assetToEdit.ruc ?? "",
                    usrMod: "",
                    codROl: data.rol ?? "",
                    orden_v: Number(data.ordenValidador) || 0,
                    codlib: data.fideicomiso ?? "",
                };

                await updatePreCliente(payload);
                toast.success("Pre-cliente actualizado correctamente");
            } else {
                const payload: IPreClienteRequest = {
                    numDoc: data.documentoNumero ?? "",
                    apePat: data.apellidoPaterno ?? "",
                    apeMat: data.apellidoMaterno ?? "",
                    nombre: data.nombre ?? "",
                    telCel: data.celular ?? "",
                    correos: data.email ?? "",
                    codPaisNac: data.paisNacionalidad ?? "",
                    codPais: data.paisDomicilio ?? "",
                    codDpto: data.departamento || null,
                    digDpto: selectedPaisDomicilioId || null,
                    codProv: data.provincia || null,
                    ubigeo: data.distrito || null,
                    dir: data.direccion ?? "",
                    codlib: data.fideicomiso ?? "",
                    orden_v: Number(data.ordenValidador) || 0,
                    codROl: data.rol ?? "",
                };

                await createPreCliente(payload);
                toast.success("Pre-cliente registrado correctamente");
            }
            queryClient.invalidateQueries({ queryKey: ["preficha-fideicomiso"] });
            reset();
            onClose?.();
        } catch (error) {
            toast.error("Error al registrar/actualizar pre-cliente");
            console.error(error);
        } finally {
            setLoader(false);
            setIsSubmitting(false);
        }
    };

    const isPeru = selectedPaisDomicilioId === "64";

    const documentoNumero = watch("documentoNumero");                                                                                                                                                                                                                          
                                                                                                                                                                                                                                                                             
    const handleBuscarPersonaReniec = useCallback(async () => {                                                                                                                                                                                                                
        const numeroDocumento = documentoNumero?.trim() ?? "";                                                                                                                                                                                                                 
                                                                                                                                                                                                                                                                                
        if (assetToEdit) return;                                                                                                                                                                                                                                               
                                                                                                                                                                                                                                                                                
        if (numeroDocumento.length !== 8) {                                                                                                                                                                                                                                    
            setIsReniecFieldsLocked(false);                                                                                                                                                                                                                                    
            return;                                                                                                                                                                                                                                                            
        }                                                                                                                                                                                                                                                                      
                                                                                                                                                                                                                                                                                
        setIsFetchingReniec(true);                                                                                                                                                                                                                                             
                                                                                                                                                                                                                                                                                
        try {
            const response = await obtenerPersonaReniec(numeroDocumento);                                                                                                                                                                                                      
                                                                                                                                                                                                                                                                                
            if (!response.status || !response.data) {                                                                                                                                                                                                                          
                throw new Error(response.message || "No se pudo obtener datos de RENIEC");                                                                                                                                                                                     
            }                                                                                                                                                                                                                                                                  
                                                                                                                                                                                                                                                                                
            setValue("apellidoPaterno", response.data.apellidoPaterno ?? "", { shouldValidate: true });                                                                                                                                                                        
            setValue("apellidoMaterno", response.data.apellidoMaterno ?? "", { shouldValidate: true });                                                                                                                                                                        
            setValue("nombre", response.data.nombres ?? "", { shouldValidate: true });                                                                                                                                                                                         
            setIsReniecFieldsLocked(true);                                                                                                                                                                                                                                     
        } catch (error) {                                                                                                                                                                                                                                                      
            console.error("Error obteniendo persona RENIEC:", error);                                                                                                                                                                                                          
            setIsReniecFieldsLocked(false);                                                                                                                                                                                                                                    
        } finally {                                                                                                                                                                                                                                                            
            setIsFetchingReniec(false);                                                                                                                                                                                                                                        
        }                                                                                                                                                                                                                                                                      
    }, [assetToEdit, documentoNumero, setValue]);

    useEffect(() => {                                                                                                                                                                                                                                                          
        if ((documentoNumero?.trim() ?? "").length !== 8) {                                                                                                                                                                                                                    
            setIsReniecFieldsLocked(false);                                                                                                                                                                                                                                    
        }                                                                                                                                                                                                                                                                      
    }, [documentoNumero]);

    useEffect(() => {
        if (!open || !assetToEdit || distritoList.length === 0) return;

        const distrito = assetToEdit.ubigeo?.trim() ?? "";
        const exists = distritoList.some((item) => item.value === distrito);

        if (exists) {
            setValue("distrito", distrito, { shouldValidate: true });
            setSelectedDistritoId(distrito);
        }
    }, [open, assetToEdit, distritoList, setValue]);

    useEffect(() => {
        if (!open || !assetToEdit || provinciaList.length === 0) return;

        const provincia = assetToEdit.codProv?.trim() ?? "";
        const exists = provinciaList.some((item) => item.value === provincia);

        if (exists) {
            setValue("provincia", provincia, { shouldValidate: true });
            setSelectedProvinciaId(provincia);
        }
    }, [open, assetToEdit, provinciaList, setValue]);

    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        isValid,
        // Fideicomiso
        searchFideicomiso,
        filteredFideicomiso,
        fideicomisoList,
        handleSearchFideicomiso,
        isFetchingFideicomiso,
        // Paises Nacionalidad
        searchPaisesNacionalidad,
        filteredPaisesNacionalidad,
        paisesNacionalidadList,
        handleSearchPaisesNacionalidad,
        isFetchingPaisesNacionalidad,
        // Paises Domicilio
        searchPaisesDomicilio,
        filteredPaisesDomicilio,
        paisesDomicilioList,
        handleSearchPaisesDomicilio,
        isFetchingPaisesDomicilio,
        selectedPaisDomicilioId,
        setSelectedPaisDomicilioId,
        // Departamento
        searchDepartamento,
        filteredDepartamento,
        departamentoList,
        handleSearchDepartamento,
        isFetchingDepartamento,
        selectedDepartamentoId,
        setSelectedDepartamentoId,
        // Provincia
        searchProvincia,
        filteredProvincia,
        provinciaList,
        handleSearchProvincia,
        isFetchingProvincia,
        selectedProvinciaId,
        setSelectedProvinciaId,
        // Distrito
        searchDistrito,
        filteredDistrito,
        distritoList,
        handleSearchDistrito,
        isFetchingDistrito,
        selectedDistritoId,
        setSelectedDistritoId,
        // Rol
        searchRol,
        filteredRol,
        rolList,
        handleSearchRol,
        isFetchingRol,

        isPeru,
        errors,

        handleBuscarPersonaReniec,
        isFetchingReniec,
        isReniecFieldsLocked,
        isSubmitting
    }

}