import { Button, Menu, MenuItem, TextField, InputAdornment, Typography, IconButton } from "@mui/material";
import { useState } from "react";
import { ArrowDownIcon, CloseTransparentIcon } from "@global/icons";
import useFiltroNomCliStore from "../store/useNomCliStore";

export default function CodClienSelector() {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [filter, setFilter] = useState('');
    const setFiltroCliente = useFiltroNomCliStore((state) => state.setFiltroCliente);
    const resetFiltroCliente = useFiltroNomCliStore((state) => state.resetFiltroCliente);
    const filtroCliente = useFiltroNomCliStore((state) => state.filtroCliente);

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(event.currentTarget);
        setFilter(filtroCliente);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setFilter(event.target.value);
    };

    const handleSearch = () => {
        // Asignamos el valor del filtro al valor filtrado
        setFiltroCliente(filter);
        setFilter(filter);
        setAnchorEl(null);
    };

    const clearFilter = () => {
        setFilter(''); // Aquí directamente seteas el estado del filter a vacío
        setAnchorEl(null);
        resetFiltroCliente();
    };

    const avoidBubblingUp = (e: React.KeyboardEvent) => {
        e.stopPropagation();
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
                Cód cliente
            </Button>


            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleClose}
                anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'center',
                }}
                transformOrigin={{
                    vertical: 'top',
                    horizontal: 'center',
                }}
                PaperProps={{
                    sx: {
                        marginTop: "10px",
                        borderRadius: "6px",
                        backgroundColor: "#FFF",
                        boxShadow: "none",
                        border: "1px solid #667085",
                        width: "200px",
                        padding: "10px",
                    }
                }}
            >
                <MenuItem onKeyDown={avoidBubblingUp}
                    sx={{ display: 'flex', flexDirection: 'column', padding: 0, alignItems: 'flex-start', }}>
                    <Typography
                        sx={{
                            marginBottom: "8px",
                            color: "#000000", fontSize: "12px", fontWeight: "400"
                        }}
                    >
                        Digite Código
                    </Typography>

                    <TextField
                        placeholder="--"
                        value={filter}
                        onChange={handleInputChange}
                        fullWidth
                        type="text"
                        sx={{
                            marginBottom: "10px",
                            '& .MuiOutlinedInput-root': {
                                height: '32px',
                                backgroundColor: '#F3F3F3',
                                '& fieldset': {
                                    borderColor: '#797979',
                                },
                                '&:hover fieldset': {
                                    borderColor: '#797979',
                                },
                                '&.Mui-focused fieldset': {
                                    borderColor: '#797979',
                                },
                            },
                            '& .MuiInputBase-input': {
                                padding: '0 8px',
                            },
                        }}
                        InputProps={{
                            endAdornment: filter && (
                                <InputAdornment position="end">
                                    <IconButton
                                        size="small"
                                        onClick={clearFilter} // usamos la función correcta
                                    >
                                        <CloseTransparentIcon sx={{ width: 10, height: 10 }} />
                                    </IconButton>
                                </InputAdornment>
                            ),
                        }}
                    />



                    <Button
                        onClick={handleSearch}
                        disabled={!filter}
                        fullWidth
                        sx={{
                            textTransform: 'none',
                            border: 'none',
                            boxShadow: 'none',
                            borderRadius: "6px",
                            color: (!filter ? '#C4C7D6' : '#FFF'),  // Color del texto
                            backgroundColor: (!filter ? '#C4C7D6' : '#14205B'), // Color de fondo
                            '&:hover': {
                                backgroundColor: (!filter ? '#C4C7D6' : '#14205B'), // Hover color
                            }
                        }}
                    >
                        Buscar
                    </Button>
                </MenuItem>
            </Menu>

        </div>
    );
}
