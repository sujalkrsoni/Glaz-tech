"use client";

import AuthGuard from "@/components/AuthGuard";
import { useAuth } from "@/context/AuthContext";
import Wrapper from "@/components/common/Wrapper";
import { useMemo, useState } from "react";
import TableComponent from "@/components/common/Table";
import { resolveOperationsAllowed } from "@/hooks/general";

const columns = [
  { key: "_id", label: "User ID" },
  { key: "name", label: "Name", sortable: true },
  { key: "email", label: "Email", sortable: true },
  { key: "mobile", label: "Phone", sortable: true },
  { key: "status", label: "Status", sortable: true, multiPurposeProps: { type: "label" }, isMultiPurpose: true },

  { key: "ownerType", label: "Owner Type", fallback: "-" },
  { key: "createdAt", label: "Created On", isDateTime: true, sortable: true },
  { key: "updatedAt", label: "Updated On", isDateTime: true, sortable: true },
];

const filterOptions = [
  { label: "Name", value: "name" },
  { label: "Email", value: "email" },
  { label: "Phone", value: "mobile" },
  { label: "Status", value: "status" },
];

const STATUS_TABS = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "pending_verification", label: "Pending Verification" },
  { key: "inactive", label: "Inactive" },
  { key: "suspended", label: "Suspended" },
];

export default function TenantsPage() {
  const { user } = useAuth();
  const [status, setStatus] = useState("all");

  let operationsAllowed = useMemo(
    () => resolveOperationsAllowed(user, "User"),
    [user]
  );

  operationsAllowed = { ...operationsAllowed, create: true , read: true , update: true , delete: true };

  const additionalFilters = useMemo(() => ({
    role: "tenant",
    ...(status !== "all" ? { status } : {})
  }), [status]);

  return (
    <AuthGuard>
      <Wrapper>
        <div className="flex items-center gap-2 mb-4">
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
          type="Tenant"
          columns={columns as any}
          filterOptions={filterOptions}
          operationsAllowed={operationsAllowed}
          additionalFilters={additionalFilters}
        />
      </Wrapper>
    </AuthGuard>
  );
}

