import { useModal } from "@global/hooks/useModal";
import { AddSquareIcon, PencilEditIcon } from "@global/icons";
import {
  Switch,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { useEffect, useState } from "react";
import { Control, Controller, useFormContext } from "react-hook-form";
import styled from "styled-components";
import { ModalLinkageFamily } from "./ModalLinkageFamily";
import { ModalLinkageJuridical } from "./ModalLinkageJuridical";
import {
  LINKAGE_FAMILY_COLUMNS,
  LINKAGE_JURIDICAL_COLUMNS,
} from "../const/columns.const";
import TrashIcon from "@global/icons/modules/TrashIcon";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { getLabelDocumentType } from "modules/customer-registration/registration-card/juridical-person/utils/getDocumentLabel";
import { useGeneralDataJuridicalStore } from "../../general-data-juridical/store/useGeneralDataJuridicalStore";

const CustomSwitch = styled(Switch)(({ theme, checked }) => ({
  width: 50,
  height: 25,
  padding: 0,
  "& .MuiSwitch-switchBase": {
    position: "absolute",
    top: 2,
    left: 2,
    padding: 0,
    "&.Mui-checked": {
      transform: "translateX(25px)",
      "& + .MuiSwitch-track": {
        backgroundColor: "#E8E9EF",
        border: "2px solid #1164E7",
      },
      "& .MuiSwitch-thumb": {
        backgroundColor: "#1164E7",
        marginLeft: 0,
      },
    },
  },
  "& .MuiSwitch-thumb": {
    width: 18,
    height: 18,
    marginTop: 1,
    marginLeft: 1,
    backgroundColor: "#fff",
  },
  "& .MuiSwitch-track": {
    width: "100%",
    height: "100%",
    borderRadius: 20,
    backgroundColor: "#BDBDBD",
    opacity: 1,
    transition: "background-color 0.3s ease",
  },
}));

const familyRelationships = {
  "01": "Abuelo(a)",
  "02": "Padre",
  "03": "Madre",
  "04": "Hermano(a)",
  "05": "Hijo(a)",
  "06": "Nieto(a)",
  "07": "Cónyuge/Concubino",
  "08": "Suegro(a)",
  "09": "Cuñado(a)",
};

interface Props {
  title: string;
  description: string;
  name: string;
  control: Control;
  typeLinkage?: "family" | "juridical" | "pep";
  isToggle?: boolean;
}

export const LinkagePepToogle = ({
  description,
  name,
  title,
  control,
  typeLinkage,
  isToggle,
}: Props) => {
  const {
    setValue,
    watch,
    formState: { errors },
  } = useFormContext();
  const initialValuesGeneral = useGeneralDataJuridicalStore(
    (state) => state.initialValues,
  );
  const watchFamyliesLinkage = watch("linkageFamily");
  const watchJuridicalLinkage = watch("linkageJuridical");
  const docNumberWatch = watch("documentNumber");

  const initialData =
    typeLinkage === "family" ? watchFamyliesLinkage : watchJuridicalLinkage;

  const [items, setItems] = useState(initialData || []);
  const [currentItem, setCurrentItem] = useState(null);
  const modalLinkageFamily = useModal();
  const modalLinkageJuridical = useModal();

  useEffect(() => {
    if (typeLinkage === "family") {
      setValue("linkageFamily", items, { shouldValidate: true });
      return;
    }

    if (typeLinkage === "juridical") {
      setValue("linkageJuridical", items, { shouldValidate: true });
    }
  }, [items, setValue, typeLinkage]);

  useEffect(() => {
    if (typeLinkage === "pep") return;

    const normalizedItems = (initialData || []).map((item, index) => ({
      ...item,
      id: item.id ?? `${typeLinkage}-${item.documentNumber || index}-${index}`,
    }));

    setItems((prevItems) => {
      const prevSerialized = JSON.stringify(prevItems || []);
      const nextSerialized = JSON.stringify(normalizedItems);

      if (prevSerialized === nextSerialized) {
        return prevItems;
      }

      return normalizedItems;
    });
  }, [initialData, typeLinkage]);

  const saveItem = (item) => {
    const newItem = {
      ...item,
      id: crypto.randomUUID(),
    };
    setItems([...items, newItem]);
  };

  const handleDelete = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const handleEdit = (id, item) => {
    setItems(items.map((i) => (i.id === id ? { ...i, ...item } : i)));
  };

  const onOpenModalUpdate = (item) => {
    setCurrentItem(item);

    if (typeLinkage === "family") {
      modalLinkageFamily.openModal();
    } else {
      modalLinkageJuridical.openModal();
    }
  };

  const onCloseModalFamily = () => {
    setCurrentItem(null);
    modalLinkageFamily.closeModal();
  };

  const onCloseModalJuridical = () => {
    setCurrentItem(null);
    modalLinkageJuridical.closeModal();
  };

  const COLUMS =
    typeLinkage === "family"
      ? LINKAGE_FAMILY_COLUMNS
      : LINKAGE_JURIDICAL_COLUMNS;

  return (
    <div className="w-full border-2 border-zinc-200 rounded-lg">
      {modalLinkageFamily.open && (
        <ModalLinkageFamily
          onSave={saveItem}
          items={items}
          currentItem={currentItem}
          onClose={onCloseModalFamily}
          open={modalLinkageFamily.open}
          onUpdate={handleEdit}
          currentDocNumber={docNumberWatch}
        />
      )}

      {modalLinkageJuridical.open && (
        <ModalLinkageJuridical
          onSave={saveItem}
          items={items}
          onUpdate={handleEdit}
          currentItem={currentItem}
          currentDocNumber={initialValuesGeneral.documentNumber}
          onClose={onCloseModalJuridical}
          open={modalLinkageJuridical.open}
        />
      )}

      <div
        className={`flex items-center justify-between ${isToggle ? "bg-[#F3F7FC]" : ""} p-4`}
      >
        <div className="space-y-2">
          <h3 className="text-sm sm:text-base font-medium">{title}</h3>
          <p className="text-xs sm:text-sm">{description}</p>
        </div>

        <Controller
          name={name}
          control={control}
          defaultValue={false}
          render={({ field }) => {
            return (
              <CustomSwitch
                checked={field.value}
                onChange={(e) => field.onChange(e.target.checked)}
              />
            );
          }}
        />
      </div>

      {isToggle && typeLinkage !== "pep" && (
        <div className="p-4 space-y-4">
          <div
            onClick={
              typeLinkage === "family"
                ? modalLinkageFamily.openModal
                : modalLinkageJuridical.openModal
            }
            className="inline-flex w-full justify-center items-center text-blue-200 gap-2 p-4 border border-dashed cursor-pointer border-blue-200 rounded-lg font-medium"
          >
            <AddSquareIcon /> Agregar
          </div>

          {items.length > 0 && (
            <TableContainer
              sx={{
                paddingBottom: "20px",
                overflowX: "auto",
                "&::-webkit-scrollbar": {
                  height: "18px",
                },
                "&::-webkit-scrollbar-track": {
                  background: "#74C947",
                  borderRadius: "10px",
                  height: "18px",
                },
                "&::-webkit-scrollbar-thumb": {
                  background: "#FFFFFF",
                  borderRadius: "20px",
                  border: "2px solid transparent",
                  backgroundClip: "content-box",
                },
              }}
            >
              <Table>
                <TableHead>
                  <TableRow className="bg-[#EBF7FF]">
                    {COLUMS.map((column) => (
                      <TableCell
                        key={column.id}
                        align="center"
                        className="text-sm sm:text-base font-medium"
                      >
                        {column.label}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>

                <TableBody>
                  {items.map((row, index) => (
                    <TableRow key={row.id}>
                      <TableCell align="center">{index + 1}</TableCell>
                      <TableCell align="center">
                        {getLabelDocumentType(row.documentType)}
                      </TableCell>
                      <TableCell align="center">{row.documentNumber}</TableCell>
                      {typeLinkage === "family" ? (
                        <>
                          <TableCell align="center">
                            {row.names} {row.paternalSurname}{" "}
                            {row.maternalSurname}
                          </TableCell>
                          <TableCell align="center">
                            {familyRelationships[row.parent]}
                          </TableCell>
                        </>
                      ) : (
                        <>
                          <TableCell align="center">
                            {row.socialReason}
                          </TableCell>
                          <TableCell align="center">
                            {row.percentage}%
                          </TableCell>
                        </>
                      )}
                      <TableCell align="center">
                        <div className="flex items-center gap-2 justify-center">
                          <PencilEditIcon
                            className="size-6 cursor-pointer"
                            onClick={() => onOpenModalUpdate(row)}
                          />
                          <TrashIcon
                            className="size-6 cursor-pointer"
                            onClick={() => handleDelete(row.id)}
                          />
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </div>
      )}

      {isToggle && typeLinkage === "pep" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4">
          <CustomInput
            name="chargePep"
            label="Cargo"
            control={control}
            variant="secondary"
            width="100%"
            isUpperCase
            placeholder="Digite cargo"
            hasValidation
            errorMessage={errors?.chargePep?.message as string}
          />

          <CustomInput
            name="institutionPep"
            label="Institución"
            control={control}
            variant="secondary"
            width="100%"
            isUpperCase
            placeholder="Digite institución"
            hasValidation
            errorMessage={errors?.institutionPep?.message as string}
          />
        </div>
      )}
    </div>
  );
};
