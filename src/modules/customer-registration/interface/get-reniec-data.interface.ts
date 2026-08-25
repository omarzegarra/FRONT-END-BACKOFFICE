export interface IGetReniecData {
  watchDocType?: string;
  watchDocNumber: string;
  index: number;
  refProvince: React.MutableRefObject<string>;
  refDepartment: React.MutableRefObject<string>;
  refCountry?: React.MutableRefObject<string>;
}