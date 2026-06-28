import { FormField } from "@/hooks/types";
import {
  b2bAccountAddressType,
  b2bAccountBankType,
  b2bAccountCoreType,
  b2bAccountDocumentsType,
  b2bAccountNotificationType,
  b2bAccountSystemType,
  b2bAccountVerificationType,
} from "@/components/formTypes/b2bAccountBaseType";

export const b2bOwnerType: FormField[] = [
  ...b2bAccountCoreType,
  ...b2bAccountVerificationType,
  {
    type: "br",
    widthFull: true,
    name: "profileBreak",
    label: "Owner Profile",
  },
  {
    type: "text",
    name: "ownerProfile.agencyName",
    label: "Agency Name",
    placeholder: "Agency or company name",
  },
  {
    type: "text",
    name: "ownerProfile.gstNumber",
    label: "GST Number",
    placeholder: "GSTIN",
  },
  {
    type: "number",
    name: "ownerProfile.fleetSize",
    label: "Fleet Size",
    placeholder: "0",
    min: 0,
  },
  {
    type: "number",
    name: "ownerProfile.managedDrivers",
    label: "Managed Drivers",
    placeholder: "0",
    min: 0,
  },
  ...b2bAccountAddressType,
  ...b2bAccountBankType,
  ...b2bAccountNotificationType,
  ...b2bAccountDocumentsType,
  ...b2bAccountSystemType,
];
