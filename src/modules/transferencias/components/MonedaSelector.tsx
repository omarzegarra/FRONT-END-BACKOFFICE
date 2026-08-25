import { ArrowDownIcon } from "@global/icons";
import { Button, Menu, MenuItem, Radio, Typography } from "@mui/material";
import { useState } from "react";
import useMonedaStore, { MonedaEnum } from "../store/useMonedaStore";

export default function MonedaSelector() {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const { moneda, setMoneda } = useMonedaStore();

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = (value: MonedaEnum) => {
        setMoneda(value);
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
                Moneda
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
                <MenuItem onClick={() => handleClose(MonedaEnum.TODOS)} style={{ display: "flex", justifyContent: "space-between" }}>
                    <Typography>Todos</Typography>
                    <Radio checked={moneda === MonedaEnum.TODOS} />
                </MenuItem>

                <MenuItem onClick={() => handleClose(MonedaEnum.SOLES)} style={{ display: "flex", justifyContent: "space-between" }}>
                    <Typography>Soles</Typography>
                    <Radio checked={moneda === MonedaEnum.SOLES} />
                </MenuItem>

                <MenuItem onClick={() => handleClose(MonedaEnum.DOLARES)} style={{ display: "flex", justifyContent: "space-between" }}>
                    <Typography>Dólares</Typography>
                    <Radio checked={moneda === MonedaEnum.DOLARES} />
                </MenuItem>

            </Menu>
        </div>
    );
}
