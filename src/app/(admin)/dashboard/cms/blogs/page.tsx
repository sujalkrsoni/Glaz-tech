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
    key: "title",
    label: "Title",
    sortable: true,
    imageWithKey: "image",
  },
  { key: "meta_title", label: "Meta Title", fallback: "-" },
  { key: "slug", label: "Slug", fallback: "-" },
  { key: "createdAt", label: "Created On", isDateTime: true, sortable: true },
  { key: "updatedAt", label: "Updated On", isDateTime: true, sortable: true },
];

const filterOptions = [
  { label: "Title", value: "title" },
  { label: "Meta Title", value: "meta_title" },
  { label: "Slug", value: "slug" },
];

export default function BlogsPage() {
  const formType = "Blog";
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
