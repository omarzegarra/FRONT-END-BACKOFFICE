import { ArrowDownIcon } from "@global/icons";
import { Button, Menu, MenuItem, Radio, Typography } from "@mui/material";
import { useState } from "react";
import useTipoTranStore, { TipoTranEnum } from "../store/useTipoTranStore";

export default function TipoTransSelector() {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const { tipoTran, setTipoTran } = useTipoTranStore();

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = (value: TipoTranEnum) => {
        setTipoTran(value);
        setAnchorEl(null);
    };

    return (
        <div>
            <Button
                onClick={handleClick}
                endIcon={<ArrowDownIcon />}
                sx={{
                    textTransform: "none",
                    border: "none",
                    boxShadow: "none",
                    color: "#0A3D8D",
                }}
            >
                Tipo
            </Button>

            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={() => setAnchorEl(null)}
                anchorOrigin={{
                    vertical: 'bottom',   // Se ancla abajo del botón
                    horizontal: 'center', // Se centra horizontalmente respecto al botón
                }}
                transformOrigin={{
                    vertical: 'top',      // El menú empieza desde arriba
                    horizontal: 'center', // El menú se centra horizontalmente
                }}
                PaperProps={{
                    sx: {
                        marginTop: "10px",   // Separación de 5px hacia abajo
                        borderRadius: "6px",
                        backgroundColor: "#FFF",
                        boxShadow: "none",
                        border: "1px solid #667085",
                        width: "150px",
                    }
                }}
            >
                <MenuItem onClick={() => handleClose(TipoTranEnum.TODOS)} style={{ display: "flex", justifyContent: "space-between" }}>
                    <Typography>Todos</Typography>
                    <Radio checked={tipoTran === TipoTranEnum.TODOS} />
                </MenuItem>

                <MenuItem onClick={() => handleClose(TipoTranEnum.RETIRO)} style={{ display: "flex", justifyContent: "space-between" }}>
                    <Typography>Retiro</Typography>
                    <Radio checked={tipoTran === TipoTranEnum.RETIRO} />
                </MenuItem>

                <MenuItem onClick={() => handleClose(TipoTranEnum.DEPOSITO)} style={{ display: "flex", justifyContent: "space-between" }}>
                    <Typography>Depósito</Typography>
                    <Radio checked={tipoTran === TipoTranEnum.DEPOSITO} />
                </MenuItem>

            </Menu>
        </div>
    );
}
