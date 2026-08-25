import { FileEditIcon } from "@global/icons/FileEditIcon";
import { KeySquareIcon } from "@global/icons/KeySquareIcon";

export const SIGNATURE_TYPES = [
  {
    value: "M",
    label: "Firma manual",
    Icon: <FileEditIcon className="size-14 text-blue-700" />,
  },
  {
    value: "V",
    label: "Firma digital",
    Icon: <KeySquareIcon className="size-14 text-blue-700" />,
  },
];
