"use client";

import useFetch from "@/hooks/useFetch";
import AuthGuard from "@/components/AuthGuard";
import Loader from "@/components/common/Loader";
import Wrapper from "@/components/common/Wrapper";
import TableComponent from "@/components/common/Table";
import { useAuth } from "@/context/AuthContext";
import { resolveOperationsAllowed } from "@/hooks/general";
import { endpoints } from "@/data/endpoints";

const columns = [
  { key: "title", label: "Title", fallback: "-", length: 80 },
  { key: "version", label: "Version", sortable: true, fallback: "-" },
  { key: "effectiveFrom", label: "Effective From", isDate: true, sortable: true },
  {
    key: "appliesToCancellation",
    label: "Applies To Cancellation",
    transform: "capitalize",
    isMultiPurpose: true,
    multiPurposeProps: { type: "label" },
  },
  {
    key: "isActive",
    label: "Status",
    transform: "capitalize",
    isMultiPurpose: true,
    multiPurposeProps: { type: "label" },
  },
  { key: "createdAt", label: "Created On", isDateTime: true, sortable: true },
  { key: "updatedAt", label: "Updated On", isDateTime: true, sortable: true },
];

const filterOptions = [
  { label: "Title", value: "title" },
  { label: "Version", value: "version" },
  { label: "Effective From", value: "effectiveFrom" },
];

export default function RefundPolicyPage() {
  const formType = "RefundPolicy";
  const { data, loading, error } = useFetch(formType);
  const updatedData = data?.data?.result ?? data?.data;
  const paginationData = data?.data?.pagination;

  const { user } = useAuth();
  const baseOps = resolveOperationsAllowed(user, formType);
  const operationsAllowed =
    (baseOps && Object.keys(baseOps).length > 0
      ? baseOps
      : endpoints[formType]?.operations) || {};

  if (loading && !updatedData && !error) return <Loader />;

  return (
    <AuthGuard>
      <Wrapper>
        <TableComponent
          type={formType}
          columns={columns as any}
          data={updatedData}
          filterOptions={filterOptions}
          pagination_data={paginationData}
          operationsAllowed={operationsAllowed}
        />
      </Wrapper>
    </AuthGuard>
  );
}
