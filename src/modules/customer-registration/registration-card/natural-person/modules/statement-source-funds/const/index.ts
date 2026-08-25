import { OriginFunds } from "@global/constants/enums";
import { FilesKeySourceFunds, StatementSourceFunds } from "../enum";

interface FileKey {
  key: FilesKeySourceFunds;
  type: StatementSourceFunds;
  value: OriginFunds;
}

export const fileKeys: FileKey[] = [
  {
    key: FilesKeySourceFunds.donationFile,
    type: StatementSourceFunds.donationFile,
    value: OriginFunds.DONATION
  },
  {
    key: FilesKeySourceFunds.salePropertyFile,
    type: StatementSourceFunds.salePropertyFile,
    value: OriginFunds.SALE_OF_MOVABLE_IMMOVABLE_PROPERTY
  },
  {
    key: FilesKeySourceFunds.successionFile,
    type: StatementSourceFunds.successionFile,
    value: OriginFunds.SUCCESSION_ADVANCEMENT_OF_LEGITIMATE
  },
];
