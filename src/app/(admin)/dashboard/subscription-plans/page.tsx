"use client";

import useFetch from "@/hooks/useFetch";
import { endpoints } from "@/data/endpoints";
import AuthGuard from "@/components/AuthGuard";
import Loader from "@/components/common/Loader";
import { useAuth } from "@/context/AuthContext";
import Wrapper from "@/components/common/Wrapper";
import TableComponent from "@/components/common/Table";
import { resolveOperationsAllowed } from "@/hooks/general";

const columns = [
  { key: "_id", label: "Plan ID", sortable: true },
  { key: "name", label: "Plan Name", sortable: true },
  { key: "code", label: "Plan Code", sortable: true },
  {
    sortable: true,
    key: "roleScope",
    label: "Role Scope",
    transform: "capitalize",
  },
  {
    key: "price",
    label: "Price",
    sortable: true,
    transform: (value: number, row: any) =>
      `${row.currency || "INR"} ${value || 0}`,
  },
  {
    key: "interval",
    label: "Billing Interval",
    sortable: true,
    transform: "capitalize",
  },
  { key: "supportLevel", label: "Support Level", transform: "capitalize" },
  {
    key: "isActive",
    sortable: true,
    label: "Status",
    isMultiPurpose: true,
    multiPurposeProps: { type: "label" },
  },
  {
    key: "isDefault",
    sortable: true,
    label: "Default",
    isMultiPurpose: true,
    multiPurposeProps: { type: "label" },
  },
  { key: "sortOrder", label: "Sort Order", sortable: true },
  { key: "createdAt", label: "Created On", isDateTime: true, sortable: true },
  { key: "updatedAt", label: "Updated On", isDateTime: true, sortable: true },
];

const filterOptions = [
  { label: "Name", value: "name" },
  { label: "Plan Code", value: "code" },
  { label: "Role Scope", value: "roleScope" },
  { label: "Interval", value: "interval" },
  { label: "Status", value: "isActive" },
  { label: "Default", value: "isDefault" },
];

export default function SubscriptionPlansPage() {
  const formType = "SubscriptionPlans";
  const { data, loading, error } = useFetch(formType);

  // Handle different response structures - now only one plan is returned
  let paginationData = null;
  let updatedData: any[] = [];

  if (data) {
    if (Array.isArray(data?.data)) updatedData = data.data;
    else if (data?.data?.result) {
      updatedData = Array.isArray(data.data.result) ? data.data.result : [];
      paginationData = data.data.pagination;
    } else if (data?.data) {
      if (Array.isArray(data.data)) updatedData = data.data;
      else if (data.data && typeof data.data === "object") {
        updatedData = [data.data];
      }
    }
  }

  const { user } = useAuth();
  const baseOps = resolveOperationsAllowed(user, formType);
  const operationsAllowed =
    (baseOps && Object.keys(baseOps).length > 0
      ? baseOps
      : endpoints[formType]?.operations) || {};

  if (loading && !updatedData.length && !error) return <Loader />;

  if (error) {
    return (
      <AuthGuard>
        <Wrapper>
          <div className="rounded-2xl border border-rose-200/80 bg-rose-50/80 px-4 py-3 text-sm text-rose-700 shadow-sm">
            Error loading subscription plans: {error}
          </div>
        </Wrapper>
      </AuthGuard>
    );
  }

  return (
    <AuthGuard>
      <Wrapper>
        <TableComponent
          type={formType}
          data={updatedData}
          columns={columns as any}
          filterOptions={filterOptions}
          pagination_data={paginationData}
          operationsAllowed={operationsAllowed}
        />
      </Wrapper>
    </AuthGuard>
  );
}
