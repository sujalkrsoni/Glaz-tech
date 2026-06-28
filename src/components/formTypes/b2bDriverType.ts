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

export const b2bDriverType: FormField[] = [
    ...b2bAccountCoreType,
    ...b2bAccountVerificationType,
    {
        type: "br",
        widthFull: true,
        name: "profileBreak",
        label: "Driver Profile",
    },
    {
        type: "text",
        name: "driverProfile.licenseNumber",
        label: "License Number",
        placeholder: "Driver license number",
    },
    {
        type: "date",
        name: "driverProfile.licenseExpiry",
        label: "License Expiry",
    },
    {
        type: "number",
        name: "driverProfile.experienceYears",
        label: "Experience (Years)",
        placeholder: "0",
        min: 0,
    },
    {
        type: "number",
        name: "driverProfile.maxSeats",
        label: "Max Seats",
        placeholder: "4",
        min: 1,
        max: 10,
    },
    {
        type: "arrayOfString",
        name: "driverProfile.vehicleTypes",
        label: "Vehicle Types",
        placeholder: "Add vehicle types (one per line)",
        widthFull: true,
    },
    {
        type: "choose",
        name: "driverProfile.availability",
        label: "Availability",
    },
    ...b2bAccountAddressType,
    ...b2bAccountBankType,
    ...b2bAccountNotificationType,
    ...b2bAccountDocumentsType,
    ...b2bAccountSystemType,
];

