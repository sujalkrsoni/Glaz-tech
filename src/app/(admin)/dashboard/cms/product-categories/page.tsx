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
    image: true,
    key: "name",
    label: "Category Name",
    sortable: true,
    imageWithKey: "image",
  },
  { key: "slug", label: "Slug", fallback: "-" },
  { key: "priority", label: "Priority", sortable: true },
  {
    key: "status",
    label: "Status",
    transform: "capitalize",
    multiPurposeProps: { type: "label" },
    isMultiPurpose: true,
  },
  { key: "createdAt", label: "Created On", isDateTime: true, sortable: true },
  { key: "updatedAt", label: "Updated On", isDateTime: true, sortable: true },
];

const filterOptions = [
  { label: "Name", value: "name" },
  { label: "Slug", value: "slug" },
];

export default function ProductCategoriesPage() {
  const formType = "ProductCategory";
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
