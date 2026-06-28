"use client";

import useFetch from "@/hooks/useFetch";
import { endpoints } from "@/data/endpoints";
import AuthGuard from "@/components/AuthGuard";
import { useAuth } from "@/context/AuthContext";
import Loader from "@/components/common/Loader";
import Wrapper from "@/components/common/Wrapper";
import TableComponent from "@/components/common/Table";
import { resolveOperationsAllowed } from "@/hooks/general";

const columns = [
  {
    key: "reason",
    label: "Reason",
    sortable: true,
    length: 80,
  },
  {
    key: "description",
    label: "Description",
    fallback: "-",
    length: 100,
  },
  {
    key: "severity",
    label: "Severity",
    transform: "capitalize",
    multiPurposeProps: { type: "label" },
    isMultiPurpose: true,
  },
  {
    key: "status",
    label: "Status",
    transform: "capitalize",
    multiPurposeProps: { type: "label" },
    isMultiPurpose: true,
  },
  {
    key: "userDetails.name",
    label: "Reported By",
    fallback: "-",
  },
  {
    key: "userDetails.email",
    label: "Reporter Email",
    fallback: "-",
  },
  {
    key: "userDetails.role",
    label: "Reporter Role",
    transform: "capitalize",
    fallback: "-",
  },
  {
    key: "ipAddress",
    label: "IP Address",
    fallback: "-",
  },
  {
    key: "reviewedAt",
    label: "Reviewed At",
    isDateTime: true,
    fallback: "-",
  },
  {
    key: "createdAt",
    label: "Created On",
    isDateTime: true,
    sortable: true,
  },
  {
    key: "updatedAt",
    label: "Updated On",
    isDateTime: true,
    sortable: true,
  },
];

const filterOptions = [
  { label: "Reason", value: "reason" },
  { label: "Severity", value: "severity" },
  { label: "Status", value: "status" },
];

export default function AbuseReportsPage() {
  const formType = "AbuseReport";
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
