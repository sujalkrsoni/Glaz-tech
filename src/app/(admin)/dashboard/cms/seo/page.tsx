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
  {
    key: "pageType",
    label: "Page Type",
    sortable: true,
  },
  { key: "slug", label: "Slug", fallback: "-" },
  { key: "title", label: "Meta Title", sortable: true },
  { key: "description", label: "Meta Description", fallback: "-" },
  {
    key: "keywords",
    label: "Keywords",
    transform: (val: string) => val || "-",
  },
  { key: "canonical", label: "Canonical URL", fallback: "-" },
  {
    key: "isIndexed",
    label: "Indexed",
    isMultiPurpose: true,
    multiPurposeProps: { type: "label" },
    transform: (val: boolean) => (val ? "Yes" : "No"),
  },
  { key: "createdAt", label: "Created On", isDateTime: true, sortable: true },
  { key: "updatedAt", label: "Updated On", isDateTime: true, sortable: true },
];

const filterOptions = [
  { label: "Page Type", value: "pageType" },
  { label: "Slug", value: "slug" },
  { label: "Title", value: "title" },
];

export default function SeoManagementPage() {
  const formType = "Seo";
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
