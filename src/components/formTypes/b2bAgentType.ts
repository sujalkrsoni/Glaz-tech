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

export const b2bAgentType: FormField[] = [
  ...b2bAccountCoreType,
  ...b2bAccountVerificationType,
  {
    type: "br",
    widthFull: true,
    name: "profileBreak",
    label: "Agent Profile",
  },
  {
    type: "text",
    name: "agentProfile.companyName",
    label: "Company Name",
    placeholder: "Agency or company name",
  },
  {
    type: "text",
    name: "agentProfile.businessType",
    label: "Business Type",
    placeholder: "e.g. Logistics",
  },
  {
    type: "text",
    name: "agentProfile.gstNumber",
    label: "GST Number",
    placeholder: "GSTIN",
  },
  {
    type: "arrayOfString",
    name: "agentProfile.serviceAreas",
    label: "Service Areas",
    placeholder: "Add service areas (one per line)",
    widthFull: true,
  },
  {
    type: "choose",
    name: "agentProfile.subscriptionBypass",
    label: "Subscription Bypass",
  },
  ...b2bAccountAddressType,
  ...b2bAccountBankType,
  ...b2bAccountNotificationType,
  ...b2bAccountDocumentsType,
  ...b2bAccountSystemType,
];
