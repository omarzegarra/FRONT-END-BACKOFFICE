import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { findEmp } from "../../services/obligaciones.service";
import { useEffect, useState } from "react";
import { obligacionesSchema, ObligacionesSchema } from "../../schema/obligaciones.schema";
import { companyInitial, FILTERS_OBLIGACIONES_DEFAULT, ESTADOS_OBLIGACIONES, TIPOS_OBLIGACIONES } from "../../const";
import { useObligacionesParamsStore } from "../../store/useObligacionesParams";
import { IObligacionesEmpresaItem, Option } from "../../interface/obligaciones.interface";

export const useFilterBoxObligaciones = () => {

    const { control, handleSubmit, formState: { isValid } } =
        useForm<ObligacionesSchema>({
            resolver: yupResolver(obligacionesSchema),
            defaultValues: FILTERS_OBLIGACIONES_DEFAULT
        });

    const setBodyRequest = useObligacionesParamsStore(
        (state) => state.setBodyRequest
    );
    const setUrlParams = useObligacionesParamsStore((state) => state.setUrlParams);

    const [companiesList, setCompaniesList] = useState<Option[]>(companyInitial);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await findEmp();
                const itemsFiltrados = response.body.lista.filter(emp => emp.libreria.startsWith('OBLIG'));

                const options = itemsFiltrados.map((item: IObligacionesEmpresaItem) => ({
                    value: item.codemp,
                    label: item.codlib + "-" + item.nomemp, 
                    ...item,
                }));

                setCompaniesList(prev => [...prev, ...options]);
            } catch (error) {
                console.error('Error fetching companies:', error);
            }
        };
        fetchData();
    }, []);

    const onSubmit = (data: ObligacionesSchema) => {
        setBodyRequest(data);
        setUrlParams({ page: 0 });
    };

    return {
        control,
        handleSubmit: handleSubmit(onSubmit),
        isValid,
        companiesList,
        estadosList: ESTADOS_OBLIGACIONES,
        tiposList: TIPOS_OBLIGACIONES,
    };
};