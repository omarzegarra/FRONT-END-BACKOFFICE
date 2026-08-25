import { IconAprobar } from "@global/icons/IconAprobar";
import { IconBloquear } from "@global/icons/IconBloquear";
import { IconDesbloquear } from "@global/icons/IconDesbloquear";
import { IconEditar } from "@global/icons/IconEditar";
import { IconEliminar } from "@global/icons/IconEliminar";
import { IconEnviarAprobacion } from "@global/icons/IconEnviarAprobacion";
import { IconObsoleto } from "@global/icons/IconObsoleto";
import { IconRechazar } from "@global/icons/IconRechazar";
import { IconReplicar } from "@global/icons/IconReplicar";
import { IconVer } from "@global/icons/IconVer";
import { IconButton, Menu, MenuItem, Tooltip } from "@mui/material";
import { useState } from "react";

// interface RowActionMenuProps {
//   onView?: () => void;
//   onEdit?: () => void;
//   onEnviarAprobacion?: () => void;
//   onAprobar?: () => void;
//   onRechazar?: () => void;
//   onReplicar?: () => void;
//   onBloquear?: () => void;
//   onDesbloquear?: () => void;
//   onMarcarObsoleto?: () => void;
// }

// export const RowActionMenu = ({
//   onView,
//   onEdit,
//   onEnviarAprobacion,
//   onAprobar,
//   onRechazar,
//   onReplicar,
//   onBloquear,
//   onDesbloquear,
//   onMarcarObsoleto
// }: RowActionMenuProps) => {
//   const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
//   const open = Boolean(anchorEl);

//   const handleOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
//     setAnchorEl(event.currentTarget);
//   };

//   const handleClose = () => {
//     setAnchorEl(null);
//   };

//   const handleAction = (action?: () => void) => {
//     handleClose();
//     action?.();
//   };

//   return (
//     <>
//       <IconButton size="small" onClick={handleOpen}>
//         <span className="text-[20px] leading-none">⋮</span>
//       </IconButton>

//       <Menu
//         anchorEl={anchorEl}
//         open={open}
//         onClose={handleClose}
//         anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
//         transformOrigin={{ vertical: "top", horizontal: "right" }}
//       >
//         <MenuItem onClick={() => handleAction(onView)}>
//           Ver detalle
//         </MenuItem>

//         { onEdit && (
//           <MenuItem onClick={() => handleAction(onEdit)}>
//             Editar
//           </MenuItem>
//         ) }

//         { onEnviarAprobacion && (
//           <MenuItem onClick={ () => handleAction(onEnviarAprobacion) }>
//             Enviar aprobación
//           </MenuItem>
//         ) }

//         { onAprobar && (
//           <MenuItem onClick={ () => handleAction(onAprobar) }>
//             Aprobar
//           </MenuItem>
//         ) }

//         { onRechazar && (
//           <MenuItem onClick={ () => handleAction(onRechazar) }>
//             Rechazar
//           </MenuItem>
//         ) }
        
//         { onReplicar && (
//           <MenuItem onClick={() => handleAction(onReplicar)}>
//             Replicar
//           </MenuItem>

//         ) }
        
//         { onBloquear && (
//           <MenuItem onClick={() => handleAction(onBloquear)}>
//             Bloquear
//           </MenuItem>
//         ) }

//         { onDesbloquear && (
//           <MenuItem onClick={() => handleAction(onDesbloquear)}>
//             Desbloquear
//           </MenuItem>
//         ) }

//         { onMarcarObsoleto && (
//           <MenuItem onClick={ () => handleAction(onMarcarObsoleto) }>
//             Marcar obsoleta
//           </MenuItem>
//         ) }

//       </Menu>
//     </>
//   );
// };
interface RowActionMenuProps {
  onView?: () => void;
  onEdit?: () => void;
  onEnviarAprobacion?: () => void;
  onAprobar?: () => void;
  onRechazar?: () => void;
  onReplicar?: () => void;
  onBloquear?: () => void;
  onDesbloquear?: () => void;
  onMarcarObsoleto?: () => void;
  onEliminar?: () => void;
}

export const RowActionMenu = ({
  onView,
  onEdit,
  onEnviarAprobacion,
  onAprobar,
  onRechazar,
  onReplicar,
  onBloquear,
  onDesbloquear,
  onMarcarObsoleto,
  onEliminar
}: RowActionMenuProps) => {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "4px" }}>
      {onView && <Tooltip title="Ver detalle"><IconButton size="small" onClick={onView}><IconVer /></IconButton></Tooltip>}
      {onEdit && <Tooltip title="Editar"><IconButton size="small" onClick={onEdit}><IconEditar /></IconButton></Tooltip>}
      {onEnviarAprobacion && <Tooltip title="Enviar a aprobación"><IconButton size="small" onClick={onEnviarAprobacion}><IconEnviarAprobacion /></IconButton></Tooltip>}
      {onAprobar && <Tooltip title="Aprobar"><IconButton size="small" onClick={onAprobar}><IconAprobar /></IconButton></Tooltip>}
      {onRechazar && <Tooltip title="Rechazar"><IconButton size="small" onClick={onRechazar}><IconRechazar /></IconButton></Tooltip>}
      {onReplicar && <Tooltip title="Replicar"><IconButton size="small" onClick={onReplicar}><IconReplicar /></IconButton></Tooltip>}
      {onBloquear && <Tooltip title="Bloquear"><IconButton size="small" onClick={onBloquear}><IconBloquear /></IconButton></Tooltip>}
      {onDesbloquear && <Tooltip title="Desbloquear"><IconButton size="small" onClick={onDesbloquear}><IconDesbloquear /></IconButton></Tooltip>}
      {onMarcarObsoleto && <Tooltip title="Marcar obsoleta"><IconButton size="small" onClick={onMarcarObsoleto}><IconObsoleto /></IconButton></Tooltip>}
      {onEliminar && <Tooltip title="Eliminar"><IconButton size="small" onClick={onEliminar}><IconEliminar /></IconButton></Tooltip>}
    </div>
  );
};