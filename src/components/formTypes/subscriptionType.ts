import { FormField } from "@/hooks/types";

export const subscriptionPlanType: FormField[] = [
  {
    type: "text",
    name: "name",
    label: "Plan Name",
    required: true,
    placeholder: "e.g. Premium Plan",
    maxLength: 100,
  },
  // {
  //   type: "text",
  //   name: "planCode",
  //   label: "Plan Code",
  //   placeholder: "e.g. PREM001 (optional)",
  //   maxLength: 50,
  // }, // Commented out - only one plan, no need for plan codes
  // {
  //   type: "select",
  //   name: "tier",
  //   label: "Tier",
  //   placeholder: "Select tier",
  //   options: [
  //     { value: "mini", label: "Mini" },
  //     { value: "standard", label: "Standard" },
  //     { value: "premium", label: "Premium" },
  //     { value: "enterprise", label: "Enterprise" },
  //   ],
  // }, // Commented out - only one plan, no tiers
  {
    type: "number",
    name: "price",
    label: "Price",
    required: true,
    placeholder: "0.00",
    min: 0,
  },
  {
    type: "text",
    name: "currency",
    label: "Currency",
    required: true,
    placeholder: "INR",
    maxLength: 10,
  },
  {
    type: "select",
    name: "interval",
    label: "Billing Interval",
    required: true,
    placeholder: "Select billing interval",
    options: [
      { value: "day", label: "Daily" },
      { value: "week", label: "Weekly" },
      { value: "month", label: "Monthly" },
      { value: "quarter", label: "Quarterly" },
      { value: "half_year", label: "Half Yearly" },
      { value: "year", label: "Yearly" },
      { value: "custom", label: "Custom" },
    ],
  },
  {
    type: "number",
    name: "durationDays",
    label: "Duration (Days)",
    placeholder: "0 (for custom intervals)",
    min: 0,
  },
  // {
  //   type: "number",
  //   name: "listingQuota",
  //   label: "Listing Quota",
  //   placeholder: "Number of listings allowed",
  //   min: 0,
  // }, // Commented out - no limit on listing quota
  // {
  //   type: "number",
  //   name: "featuredListingQuota",
  //   label: "Featured Listing Quota",
  //   placeholder: "Number of featured listings",
  //   min: 0,
  // }, // Commented out - no limit on listing quota
  {
    type: "number",
    name: "maxUnitsPerProperty",
    label: "Max Units Per Property",
    placeholder: "Maximum units per property",
    min: 0,
  },
  {
    type: "number",
    name: "maxPhotosPerProperty",
    label: "Max Photos Per Property",
    placeholder: "Maximum photos allowed",
    min: 0,
  },
  {
    type: "number",
    name: "maxVideosPerProperty",
    label: "Max Videos Per Property",
    placeholder: "Maximum videos allowed",
    min: 0,
  },
  // {
  //   type: "number",
  //   name: "maxListingsPerMonth",
  //   label: "Max Listings Per Month",
  //   placeholder: "0 for unlimited",
  //   min: 0,
  // }, // Commented out - no limit on listing quota
  {
    type: "select",
    name: "supportLevel",
    label: "Support Level",
    placeholder: "Select support level",
    options: [
      { value: "basic", label: "Basic" },
      { value: "priority", label: "Priority" },
    ],
  },
  // {
  //   type: "number",
  //   name: "trialDays",
  //   label: "Trial Days",
  //   placeholder: "Number of trial days",
  //   min: 0,
  // }, // Commented out - no trial date
  {
    type: "number",
    name: "gracePeriodDays",
    label: "Grace Period (Days)",
    placeholder: "Grace period after expiry",
    min: 0,
  },
  {
    type: "number",
    name: "settlementCycleDays",
    label: "Settlement Cycle (Days)",
    placeholder: "Payment settlement cycle",
    min: 0,
  },
  {
    type: "number",
    name: "commissionRate",
    label: "Commission Rate (%)",
    placeholder: "Commission percentage",
    min: 0,
    max: 100,
  },
  {
    type: "number",
    name: "listingVisibilityWeight",
    label: "Listing Visibility Weight",
    placeholder: "Visibility boost weight",
    min: 0,
  },
  {
    type: "textarea",
    name: "description",
    label: "Description",
    placeholder: "Plan description",
    rows: 3,
    widthFull: true,
  },
  {
    type: "arrayOfString",
    name: "features",
    label: "Features",
    placeholder: "Add features (one per line)",
    widthFull: true,
  },
  {
    type: "choose",
    name: "visibilityBoost",
    label: "Visibility Boost",
  },
  {
    type: "choose",
    name: "brandingEnabled",
    label: "Branding Enabled",
  },
  {
    type: "choose",
    name: "autoRenew",
    label: "Auto Renew",
  },
  {
    type: "choose",
    name: "latePaymentFeeWaiver",
    label: "Late Payment Fee Waiver",
  },
  {
    type: "choose",
    name: "priorityVerification",
    label: "Priority Verification",
  },
  {
    type: "choose",
    name: "isActive",
    label: "Is Active?",
  },
];

