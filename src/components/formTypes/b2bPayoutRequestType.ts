import { FormField } from "@/hooks/types";

export const b2bPayoutRequestType: FormField[] = [
  {
    type: "select",
    name: "status",
    label: "Payout Status",
    required: true,
    options: [
      { value: "requested", label: "Requested" },
      { value: "approved", label: "Approved" },
      { value: "paid", label: "Paid" },
      { value: "rejected", label: "Rejected" },
    ],
  },
  {
    type: "text",
    name: "payoutReference",
    label: "Payout Reference",
    placeholder: "Bank/UPI reference",
  },
  {
    type: "textarea",
    name: "notes",
    label: "Notes",
    placeholder: "Optional notes for this payout",
    rows: 3,
    widthFull: true,
  },
];
