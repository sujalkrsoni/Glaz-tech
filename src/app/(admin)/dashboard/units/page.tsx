"use client";

import { useEffect, useState } from "react";
import AuthGuard from "@/components/AuthGuard";
import Loader from "@/components/common/Loader";
import Wrapper from "@/components/common/Wrapper";
import TableComponent from "@/components/common/Table";
import { Fetch } from "@/hooks/apiUtils";

const columns = [
  {
    key: "label",
    label: "Label",
    sortable: true,
  },
  {
    key: "property.title",
    label: "Property",
    fallback: "-",
  },
  {
    key: "bedrooms",
    label: "Bedrooms",
    fallback: "-",
  },
  {
    key: "bathrooms",
    label: "Bathrooms",
    fallback: "-",
  },
  {
    key: "areaSqft",
    label: "Area (sqft)",
    fallback: "-",
  },
  {
    key: "rentAmount",
    label: "Rent Amount",
    fallback: "-",
  },
  {
    key: "status",
    label: "Status",
    transform: "capitalize",
    multiPurposeProps: { type: "label" },
    isMultiPurpose: true,
  },
  {
    key: "furnishing",
    label: "Furnishing",
    transform: "capitalize",
    fallback: "-",
  },
  { key: "createdAt", label: "Created On", isDateTime: true, sortable: true },
  { key: "updatedAt", label: "Updated On", isDateTime: true, sortable: true },
];

const filterOptions = [
  { label: "Label", value: "label" },
  { label: "Status", value: "status" },
  { label: "Property", value: "property.title" },
];

const STATUS_TABS = [
  { key: "all", label: "All" },
  { key: "available", label: "Available" },
  { key: "occupied", label: "Occupied" },
  { key: "under_maintenance", label: "Under Maintenance" },
  { key: "pending_approval", label: "Pending Approval" },
  { key: "active", label: "Active" },
  { key: "inactive", label: "Inactive" },
];

export default function UnitsPage() {
  const [status, setStatus] = useState("all");
  const [data, setData] = useState<any>(null);
  const [pagination, setPagination] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const operationsAllowed = {
    read: true,
    create: true,
    update: true,
    delete: true,
  };

  const loadData = async (nextStatus = status) => {
    try {
      setLoading(true);
      const resp: any = await Fetch(
        "api/units",
        nextStatus !== "all" ? { status: nextStatus } : {},
        8000,
        true,
        false
      );
      const payload = resp?.data ?? resp ?? {};
      setData(payload?.result ?? payload);
      setPagination(payload?.pagination);
    } catch (error) {
      console.error("Error loading units:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData(status);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  if (loading && !data) return <Loader />;

  const statusQuery = status !== "all" ? `?status=${status}` : "";

  return (
    <AuthGuard>
      <Wrapper>
        <div className="flex items-center gap-2 mb-4 flex-wrap">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setStatus(tab.key)}
              className={`rounded-full px-3 py-1 text-sm font-medium border ${
                status === tab.key
                  ? "bg-primary text-white border-primary"
                  : "bg-white text-gray-700 border-gray-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <TableComponent
          id={statusQuery}
          type="Unit"
          columns={columns as any}
          data={data}
          filterOptions={filterOptions}
          pagination_data={pagination}
          operationsAllowed={operationsAllowed}
        />
      </Wrapper>
    </AuthGuard>
  );
}

