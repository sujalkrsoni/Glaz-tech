"use client";

import { useMemo } from "react";
import useFetch from "@/hooks/useFetch";
import { endpoints } from "@/data/endpoints";
import AuthGuard from "@/components/AuthGuard";
import Loader from "@/components/common/Loader";
import { useAuth } from "@/context/AuthContext";
import Wrapper from "@/components/common/Wrapper";
import TableComponent from "@/components/common/Table";
import { resolveOperationsAllowed } from "@/hooks/general";
import { Sparkles } from "lucide-react";

const columns = [
  { key: "_id", label: "Vehicle ID", sortable: true },
  {
    key: "plateNumber",
    label: "Plate",
    sortable: true,
  },
  {
    key: "vehicleType",
    label: "Type",
    sortable: true,
  },
  {
    key: "driverAccount.name",
    label: "Driver",
    sortable: true,
    transform: (_value: any, row: any) =>
      row?.driverAccount?.name || row?.driverAccount?.email || row?.driverAccount?._id || "-",
  },
  {
    key: "ownerAccount.name",
    label: "Owner",
    sortable: true,
    transform: (_value: any, row: any) =>
      row?.ownerAccount?.name || row?.ownerAccount?.email || row?.ownerAccount?._id || "-",
  },
  {
    key: "verification.status",
    label: "Verification",
    sortable: true,
    transform: "capitalize",
  },
  {
    key: "verification.level",
    label: "Level",
    sortable: true,
    transform: "capitalize",
  },
  {
    key: "documents",
    label: "Docs",
    sortable: true,
    transform: (value: any) => (Array.isArray(value) ? value.length : 0),
  },
  {
    key: "isActive",
    label: "Active",
    sortable: true,
    transform: (value: any) => (value ? "Yes" : "No"),
  },
  { key: "createdAt", label: "Created On", isDateTime: true, sortable: true },
];

const filterOptions = [
  { label: "Plate", value: "plateNumber" },
  { label: "Type", value: "vehicleType" },
  { label: "Driver", value: "driverAccount.name" },
  { label: "Owner", value: "ownerAccount.name" },
  { label: "Verification", value: "verification.status" },
];

export default function VehicleCompliancePage() {
  const formType = "B2bVehicleCompliance";
  const { data, loading, error } = useFetch(formType);

  const { updatedData, paginationData } = useMemo(() => {
    let updatedData: any[] = [];
    let paginationData = null;

    if (data) {
      if (Array.isArray(data?.data)) {
        updatedData = data.data;
      } else if (data?.data?.result) {
        updatedData = Array.isArray(data.data.result) ? data.data.result : [];
        paginationData = data.data.pagination;
      } else if (data?.data) {
        updatedData = Array.isArray(data.data) ? data.data : [];
      }
    }

    return { updatedData, paginationData };
  }, [data]);

  const { user } = useAuth();
  const baseOps = resolveOperationsAllowed(user, formType);
  const operationsAllowed =
    (baseOps && Object.keys(baseOps).length > 0
      ? baseOps
      : endpoints[formType]?.operations) || {};

  const stats = useMemo(() => {
    const total = updatedData.length;
    const withDocs = updatedData.filter(
      (item) => Array.isArray(item.documents) && item.documents.length > 0
    ).length;
    const withoutDocs = total - withDocs;
    const verified = updatedData.filter(
      (item) => item?.verification?.status === "verified"
    ).length;

    return { total, withDocs, withoutDocs, verified };
  }, [updatedData]);

  if (loading && !updatedData.length && !error) return <Loader />;

  if (error) {
    return (
      <AuthGuard>
        <Wrapper>
          <div className="rounded-2xl border border-rose-200/80 bg-rose-50/80 px-4 py-3 text-sm text-rose-700 shadow-sm">
            Error loading vehicle compliance: {error}
          </div>
        </Wrapper>
      </AuthGuard>
    );
  }

  return (
    <AuthGuard>
      <Wrapper>
        <div className="flex flex-col gap-5">
          <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-gradient-to-r from-slate-50 via-amber-50 to-orange-50 p-4 shadow-sm">
            <div className="pointer-events-none absolute inset-0 opacity-70 mix-blend-soft-light">
              <div className="absolute -top-24 -left-10 h-52 w-52 rounded-full bg-amber-200/40 blur-3xl" />
              <div className="absolute -bottom-28 right-0 h-52 w-52 rounded-full bg-orange-200/40 blur-3xl" />
            </div>

            <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/90 shadow-md shadow-amber-200 ring-1 ring-white/80">
                  <Sparkles className="h-6 w-6 text-amber-600" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                    Compliance queue
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold leading-tight text-slate-900 md:text-3xl">
                    Vehicle Compliance
                  </h2>
                  <p className="mt-2 max-w-xl text-sm text-slate-600">
                    Review documents and verification status for vehicles in review.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative mt-5 grid grid-cols-1 gap-3 md:grid-cols-4">
              <div className="flex flex-col gap-1 rounded-2xl bg-white/80 p-3 shadow-sm ring-1 ring-slate-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">
                  Pending Vehicles
                </p>
                <p className="text-2xl font-semibold text-slate-900">
                  {stats.total}
                </p>
                <p className="text-xs text-slate-500">
                  Awaiting compliance review.
                </p>
              </div>
              <div className="flex flex-col gap-1 rounded-2xl bg-emerald-50/70 p-3 shadow-sm ring-1 ring-emerald-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-emerald-700">
                  With Documents
                </p>
                <p className="text-2xl font-semibold text-emerald-700">
                  {stats.withDocs}
                </p>
                <p className="text-xs text-emerald-700/80">
                  Documents submitted.
                </p>
              </div>
              <div className="flex flex-col gap-1 rounded-2xl bg-rose-50/70 p-3 shadow-sm ring-1 ring-rose-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-rose-700">
                  Missing Docs
                </p>
                <p className="text-2xl font-semibold text-rose-700">
                  {stats.withoutDocs}
                </p>
                <p className="text-xs text-rose-700/80">
                  Need follow-up.
                </p>
              </div>
              <div className="flex flex-col gap-1 rounded-2xl bg-blue-50/70 p-3 shadow-sm ring-1 ring-blue-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-blue-700">
                  Verified
                </p>
                <p className="text-2xl font-semibold text-blue-700">
                  {stats.verified}
                </p>
                <p className="text-xs text-blue-700/80">
                  Cleared vehicles.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl">
            <TableComponent
              type={formType}
              columns={columns as any}
              data={updatedData}
              filterOptions={filterOptions}
              pagination_data={paginationData}
              operationsAllowed={operationsAllowed}
            />
          </div>
        </div>
      </Wrapper>
    </AuthGuard>
  );
}
