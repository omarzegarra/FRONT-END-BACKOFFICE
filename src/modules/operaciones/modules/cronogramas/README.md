# Módulo de Cronogramas - Operaciones

## Descripción
Nueva pestaña "Generar Cronogramas" integrada al módulo de operaciones que permite generar cronogramas personalizados con funcionalidades avanzadas de formato de moneda y fechas.

## Características Principales

### ✅ Funcionalidades Implementadas

1. **Selección de Cliente**: Dropdown con lista de clientes disponibles
2. **Selector de Moneda**: 
   - USD (Dólar Americano) - Símbolo: $
   - PEN (Sol Peruano) - Símbolo: S/.
3. **Formato de Fecha**: dd/MM/yyyy (día/mes/año)
4. **Campos de Montos con Símbolo Dinámico**:
   - Monto de emisión
   - Comisión de administración  
   - Monto de amortización
5. **Validación de Formulario**: Todos los campos son requeridos
6. **Diseño Responsivo**: Compatible con dispositivos móviles y escritorio

### 🎨 Paleta de Colores
- **Azul Principal**: `#1164E7` (blue-200)
- **Azul Secundario**: `#0A3D8D` (blue-300)
- **Azul Oscuro**: `#14205B` (blue-400)
- **Fondo**: `#F3F3FA`
- **Cards**: `#F8F9FA`
- **Bordes**: `#E8E9EF`

## Estructura de Archivos

```
src/modules/operaciones/
├── constants/
│   └── cronogramas.constants.ts     # Constantes para tipos de personalidad, monedas y clientes
├── interfaces/
│   └── cronogramas.interface.ts     # Interfaces TypeScript
├── modules/
│   └── cronogramas/
│       └── ui/
│           └── GenerarCronogramasContainer.tsx  # Componente principal
├── schemas/
│   └── cronograma.schema.ts         # Validaciones con Yup
├── services/
│   └── cronogramas.service.ts       # Servicios API (mock)
└── utils/
    └── format.utils.ts              # Utilidades de formato
```

```
src/app/intranet/(modules)/operaciones/
└── cronogramas/
    └── page.tsx                     # Página Next.js
```

## Campos del Formulario

### Información del Cliente
- **Cliente**: Selector de cliente (requerido)
- **Moneda**: USD o PEN (requerido)
- **Nro cronograma**: Número identificador (requerido)

### Configuración del Cronograma
- **Tipo de personalidad**: TEA, TEN, TNA (requerido)
- **Fecha inicio**: Formato dd/MM/yyyy (requerido)
- **Porcentaje**: Valor numérico con decimales (requerido)
- **Plazo**: Número de días (requerido)

### Montos y Comisiones
- **Monto de emisión**: Con símbolo de moneda dinámico (requerido)
- **Comisión de administración**: Con símbolo de moneda dinámico (requerido)
- **Monto de amortización**: Con símbolo de moneda dinámico (requerido)

## Funcionalidades Técnicas

### Validación de Formulario
- Utiliza `react-hook-form` con `yup` para validaciones
- Validación en tiempo real (onChange)
- Mensajes de error personalizados

### Formato Dinámico de Moneda
- El símbolo cambia automáticamente según la moneda seleccionada
- USD → $
- PEN → S/.
- Formato numérico con separadores de miles

### Formato de Fecha
- Input: Formato estándar ISO (YYYY-MM-DD)
- Display: dd/MM/yyyy para mejor legibilidad
- Validación de fecha requerida

## Navegación
La nueva pestaña se encuentra accesible desde:
1. `/intranet/operaciones` → Card "Generar Cronogramas"
2. Directo: `/intranet/operaciones/cronogramas`

## Estados de la UI

### Estado Normal
- Formulario habilitado para edición
- Botones activos según validación

### Estado de Envío
- Botón "Generando cronograma..."
- Campos deshabilitados durante procesamiento

### Estados de Respuesta
- ✅ **Éxito**: Fondo verde, mensaje de confirmación
- ❌ **Error**: Fondo rojo, mensaje de error

## Responsive Design
- **Móvil**: Grid de 1 columna
- **Tablet**: Grid de 2-3 columnas
- **Desktop**: Grid de 3-4 columnas según sección

## Próximas Mejoras Sugeridas
- [ ] Integración con API real
- [ ] Exportar cronograma a PDF/Excel
- [ ] Historial de cronogramas generados
- [ ] Calculadora automática de cuotas
- [ ] Plantillas predefinidas de cronogramas