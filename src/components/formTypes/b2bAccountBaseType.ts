import { FormField } from "@/hooks/types";

const accountStatusOptions = [
  { value: "pending_verification", label: "Pending Verification" },
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
  { value: "suspended", label: "Suspended" },
  { value: "rejected", label: "Rejected" },
];

const verificationStatusOptions = [
  { value: "not_started", label: "Not Started" },
  { value: "in_progress", label: "In Progress" },
  { value: "verified", label: "Verified" },
  { value: "rejected", label: "Rejected" },
];

const verificationLevelOptions = [
  { value: "basic", label: "Basic" },
  { value: "advanced", label: "Advanced" },
  { value: "pro", label: "Pro" },
];

const roleOptions = [
  { value: "agent", label: "Agent" },
  { value: "driver", label: "Driver" },
  { value: "owner", label: "Owner" },
];

export const b2bAccountCoreType: FormField[] = [
  {
    type: "text",
    name: "name",
    label: "Full Name",
    required: true,
    placeholder: "Full name",
  },
  {
    type: "email",
    name: "email",
    label: "Email",
    required: true,
    placeholder: "user@email.com",
  },
  {
    type: "text",
    name: "mobile",
    label: "Mobile",
    placeholder: "Phone number",
  },
  {
    type: "password",
    name: "password",
    label: "Password",
    placeholder: "Set password",
  },
  {
    type: "text",
    name: "avatar",
    label: "Avatar URL",
    placeholder: "https://...",
  },
  {
    type: "select",
    name: "gender",
    label: "Gender",
    placeholder: "Select gender",
    options: [
      { value: "male", label: "Male" },
      { value: "female", label: "Female" },
      { value: "other", label: "Other" },
      { value: "prefer_not_to_say", label: "Prefer not to say" },
    ],
  },
  {
    type: "date",
    name: "dateOfBirth",
    label: "Date of Birth",
  },
  {
    type: "select",
    name: "role",
    label: "Role",
    options: roleOptions,
    isDisabled: true,
  },
  {
    type: "choose",
    name: "roleLocked",
    label: "Role Locked",
  },
  {
    type: "select",
    name: "accountStatus",
    label: "Account Status",
    options: accountStatusOptions,
  },
];

export const b2bAccountVerificationType: FormField[] = [
  {
    type: "br",
    widthFull: true,
    name: "verificationBreak",
    label: "Verification",
  },
  {
    type: "select",
    name: "verification.status",
    label: "Verification Status",
    options: verificationStatusOptions,
  },
  {
    type: "select",
    name: "verification.level",
    label: "Verification Level",
    options: verificationLevelOptions,
  },
  {
    type: "date",
    name: "verification.submittedAt",
    label: "Submitted At",
    isDisabled: true,
  },
  {
    type: "date",
    name: "verification.reviewedAt",
    label: "Reviewed At",
    isDisabled: true,
  },
  {
    type: "text",
    name: "verification.reviewedBy",
    label: "Reviewed By (Admin ID)",
    isDisabled: true,
    placeholder: "Admin ID",
  },
  {
    type: "textarea",
    name: "verification.notes",
    label: "Verification Notes",
    placeholder: "Notes for the verification team",
    rows: 3,
    widthFull: true,
  },
];

export const b2bAccountAddressType: FormField[] = [
  {
    type: "br",
    widthFull: true,
    name: "addressBreak",
    label: "Address",
  },
  {
    type: "text",
    name: "address.line1",
    label: "Address Line 1",
    placeholder: "Street address",
  },
  {
    type: "text",
    name: "address.line2",
    label: "Address Line 2",
    placeholder: "Apartment, suite, etc.",
  },
  {
    type: "text",
    name: "address.city",
    label: "City",
    placeholder: "City",
  },
  {
    type: "text",
    name: "address.state",
    label: "State",
    placeholder: "State",
  },
  {
    type: "text",
    name: "address.country",
    label: "Country",
    placeholder: "Country",
  },
  {
    type: "text",
    name: "address.postalCode",
    label: "Postal Code",
    placeholder: "Postal/ZIP code",
  },
];

export const b2bAccountBankType: FormField[] = [
  {
    type: "br",
    widthFull: true,
    name: "bankBreak",
    label: "Bank Details",
  },
  {
    type: "text",
    name: "bankDetails.ifscCode",
    label: "IFSC Code",
    placeholder: "IFSC",
  },
  {
    type: "text",
    name: "bankDetails.bankName",
    label: "Bank Name",
    placeholder: "Bank name",
  },
  {
    type: "text",
    name: "bankDetails.branchName",
    label: "Branch Name",
    placeholder: "Branch",
  },
  {
    type: "text",
    name: "bankDetails.accountNumber",
    label: "Account Number",
    placeholder: "Account number",
  },
  {
    type: "text",
    name: "bankDetails.accountHolderName",
    label: "Account Holder Name",
    placeholder: "Account holder",
  },
  {
    type: "choose",
    name: "bankDetails.verified",
    label: "Bank Verified",
  },
];

export const b2bAccountNotificationType: FormField[] = [
  {
    type: "br",
    widthFull: true,
    name: "notificationBreak",
    label: "Notifications",
  },
  {
    type: "choose",
    name: "notification.sms",
    label: "SMS Notifications",
  },
  {
    type: "choose",
    name: "notification.push",
    label: "Push Notifications",
  },
  {
    type: "choose",
    name: "notification.email",
    label: "Email Notifications",
  },
  {
    type: "choose",
    name: "notification.whatsapp",
    label: "WhatsApp Notifications",
  },
];

export const b2bAccountDocumentsType: FormField[] = [
  {
    type: "br",
    widthFull: true,
    name: "documentsBreak",
    label: "Documents",
  },
  {
    type: "textarea",
    name: "documents",
    label: "Documents (JSON)",
    placeholder:
      '[{"docType":"gst","number":"GSTIN","fileUrl":"https://...","verified":true}]',
    rows: 6,
    widthFull: true,
  },
];

export const b2bAccountSystemType: FormField[] = [
  {
    type: "br",
    widthFull: true,
    name: "systemBreak",
    label: "System (Read-only)",
  },
  {
    type: "date",
    name: "lastLoginAt",
    label: "Last Login At",
    isDisabled: true,
  },
  {
    type: "date",
    name: "createdAt",
    label: "Created At",
    isDisabled: true,
  },
  {
    type: "date",
    name: "updatedAt",
    label: "Updated At",
    isDisabled: true,
  },
];

