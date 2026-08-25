# Módulo de Tesorería ST

## Descripción
Módulo para la gestión y búsqueda de cuentas bancarias, incluyendo funcionalidades de sincronización con sistemas externos como Prometeo.

## Estructura de Archivos

```
tesoreria-st/
├── interfaces/
│   └── tesoreria.interface.ts    # Interfaces TypeScript para tipos de datos
├── services/
│   └── tesoreria.service.ts      # Servicios para llamadas a la API
└── ui/
    └── TesoreriaSTContainer.tsx  # Componente principal del módulo
```

## Funcionalidades

### 1. Búsqueda de Cuentas Bancarias
- Filtros disponibles:
  - Empresa (requerido)
  - Entidad Bancaria (requerido)
  - Estado (opcional)
  - Configuración Prometeo (opcional)

### 2. Botones de Acción

#### BUSCAR
- **Servicio**: `buscarCuentasBancarias()`
- **Endpoint**: `POST /api/tesoreria-st/cuentas-bancarias`
- **Descripción**: Busca cuentas bancarias según los filtros seleccionados
- **Parámetros**: FiltrosBusqueda (empresa, entidadBancaria, estado, confPrometeo)
- **TODO**: Definir el endpoint real de la API

#### LIMPIAR
- **Descripción**: Limpia todos los filtros y resultados de búsqueda
- **Sin llamada a API**

#### SINC. CUENTAS
- **Servicio**: `sincronizarCuentas()`
- **Endpoint**: `POST /api/tesoreria-st/sincronizar-cuentas`
- **Descripción**: Sincroniza las cuentas bancarias con el sistema externo
- **TODO**: Definir el endpoint real de la API y los parámetros necesarios

#### EXPORTAR
- **Servicio**: `exportarCuentasBancarias()`
- **Endpoint**: `POST /api/tesoreria-st/exportar-cuentas`
- **Descripción**: Exporta los resultados de búsqueda a un archivo Excel
- **Respuesta**: Blob (archivo Excel)
- **TODO**: Definir el endpoint real de la API

#### REPORTE SALDOS
- **Servicio**: `obtenerReporteSaldos()`
- **Endpoint**: `POST /api/tesoreria-st/reporte-saldos`
- **Descripción**: Genera un reporte detallado de saldos bancarios
- **Respuesta**: Blob (archivo Excel)
- **TODO**: Definir el endpoint real de la API

#### SINC. MASIVA PROMETEO
- **Servicio**: `sincronizarMasivaPrometeo()`
- **Endpoint**: `POST /api/tesoreria-st/sincronizar-masiva-prometeo`
- **Descripción**: Realiza una sincronización masiva con el sistema Prometeo
- **TODO**: Definir el endpoint real de la API y los parámetros necesarios

## Tabla de Resultados

Muestra las siguientes columnas:
- Empresa
- Banco
- Cód Cuenta
- Tipo de Cuenta
- Moneda
- Nro Cuenta
- Estado (con badge visual)
- Concilia
- Conf. Prometeo
- Saldo (formateado como moneda)
- Fecha Actualización (formateada)

## Próximos Pasos

1. **Definir endpoints reales de la API** con el equipo de backend
2. **Agregar lógica de autenticación** si es necesario
3. **Implementar paginación** si el volumen de datos es grande
4. **Agregar validaciones** adicionales en los filtros
5. **Implementar notificaciones** (toast/snackbar) en lugar de alerts
6. **Agregar manejo de errores** más detallado
7. **Implementar carga dinámica** de empresas y entidades bancarias desde la API
8. **Agregar tests unitarios** para los servicios y componentes

## Uso

```typescript
// La ruta está disponible en:
// /intranet/contabilidad/tesoreria-st

// El componente se puede importar directamente:
import TesoreriaSTContainer from "modules/bookkeeping/modules/tesoreria-st/ui/TesoreriaSTContainer";
```

## Variables de Entorno

Asegúrate de tener configurada la variable:
```
NEXT_PUBLIC_API_URL=<URL_DEL_BACKEND>
```

## Notas de Desarrollo

- Todos los servicios están preparados con estructura básica
- Los endpoints están marcados con TODO para su definición posterior
- El diseño es responsive y utiliza Tailwind CSS
- Los estados de carga están implementados para mejorar la UX
- Se incluyen confirmaciones para operaciones críticas (sincronizaciones)
