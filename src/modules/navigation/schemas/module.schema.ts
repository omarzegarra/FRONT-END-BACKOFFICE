import type { JSX } from "react";
import { SvgIconProps } from '@mui/material';
import * as yup from 'yup';

export const moduleResponseSchema = yup.object().shape({
    codigo: yup.number().required(),
    descripcion: yup.string().required(),
    imagen: yup.string(),
    color: yup.string(),
    ruta: yup.string(),
});

export type ModuleResponseSchema = yup.InferType<typeof moduleResponseSchema>

export const moduleSchema = yup.object().shape({
    code: yup.number().required(),
    description: yup.string().required(),
    path: yup.string().required(),
    icon: yup.string(),
    color: yup.string(),
    pathName: yup.string(),
});

export type ModuleSchema = yup.InferType<typeof moduleSchema>

export type IconComponent = (props: SvgIconProps) => JSX.Element;


export const menuResponseSchema = yup.object().shape({
    codigo: yup.number().required(),
    descripcion: yup.string().required(),
    ruta: yup.string().required(),
    rutaIntranet: yup.string(),
});

export type MenuResponseSchema = yup.InferType<typeof menuResponseSchema>

export const menuSchema = yup.object().shape({
    code: yup.number().required(),
    description: yup.string().required(),
    icon: yup.string(),
});

export type MenuSchema = yup.InferType<typeof menuSchema>


export const optionResponseSchema = yup.object().shape({
    codigo:      yup.number().required(),
    descripcion: yup.string().required(),
    ruta:        yup.string().required(),
    rutaIntranet: yup.string(),
    accesos:     yup.string().optional(), // Campo de permisos del API
});

export type OptionResponseSchema = yup.InferType<typeof optionResponseSchema>

export const optionSchema = yup.object().shape({
    code: yup.number().required(),
    description: yup.string().required(),
    path: yup.string().required(),
    pathName: yup.string(),
    label: yup.string(),
    accesos: yup.string().optional(), // Campo para control de permisos (Y = permitido)
});

export type OptionSchema = yup.InferType<typeof optionSchema>
