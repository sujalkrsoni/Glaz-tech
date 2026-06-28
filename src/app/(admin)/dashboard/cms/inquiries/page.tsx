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
  { key: "name", label: "Customer Name", sortable: true },
  { key: "phone", label: "Phone", sortable: true },
  { key: "email", label: "Email", fallback: "-" },
  { key: "product.name", label: "Product", fallback: "General" },
  {
    key: "status",
    label: "Status",
    transform: "capitalize",
    multiPurposeProps: { type: "label" },
    isMultiPurpose: true,
  },
  { key: "createdAt", label: "Received On", isDateTime: true, sortable: true },
];

const filterOptions = [
  { label: "Name", value: "name" },
  { label: "Phone", value: "phone" },
  { label: "Email", value: "email" },
];

export default function InquiriesPage() {
  const formType = "Inquiry";
  const { data, loading, error } = useFetch(formType);
  const updatedData = data?.data?.result ?? data?.data;
  const paginationData = data?.data?.pagination;

  const { user } = useAuth();
  const baseOps = resolveOperationsAllowed(user, formType);
  
  // Customizing operations allowed for Inquiries
  // Usually inquiries are read and deleted, rarely updated (except status)
  const operationsAllowed = {
    ...(baseOps || endpoints[formType]?.operations || {}),
    create: false, // Inquiries are created from public frontend
  };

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
          // showForm={false} // Since we don't need a create form for inquiries in admin
        />
      </Wrapper>
    </AuthGuard>
  );
}
