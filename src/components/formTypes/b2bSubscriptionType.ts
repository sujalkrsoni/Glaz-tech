import { FormField } from "@/hooks/types";

export const b2bSubscriptionType: FormField[] = [
  {
    type: "text",
    name: "account",
    label: "Account ID",
    required: true,
    placeholder: "B2B account ObjectId",
  },
  {
    type: "text",
    name: "planId",
    label: "Plan ID",
    required: true,
    placeholder: "Select a plan",
  },
  {
    type: "choose",
    name: "autoRenew",
    label: "Auto Renew",
  },
];
