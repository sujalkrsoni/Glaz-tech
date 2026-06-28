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
    key: "brand",
    label: "Brand",
    sortable: true,
  },
  {
    key: "vehicleModel",
    label: "Model",
    sortable: true,
  },
  {
    key: "seats",
    label: "Seats",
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
    key: "availability",
    label: "Availability",
    sortable: true,
    transform: "capitalize",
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
    key: "isActive",
    label: "Active",
    sortable: true,
    transform: (value: any) => (value ? "Yes" : "No"),
  },
  { key: "createdAt", label: "Created On", isDateTime: true, sortable: true },
  { key: "updatedAt", label: "Updated On", isDateTime: true, sortable: true },
];

const filterOptions = [
  { label: "Plate", value: "plateNumber" },
  { label: "Type", value: "vehicleType" },
  { label: "Brand", value: "brand" },
  { label: "Model", value: "vehicleModel" },
  { label: "Driver", value: "driverAccount.name" },
  { label: "Owner", value: "ownerAccount.name" },
  { label: "Availability", value: "availability" },
  { label: "Verification", value: "verification.status" },
];

export default function VehiclesPage() {
  const formType = "B2bVehicles";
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
    const active = updatedData.filter((item) => item.isActive).length;
    const available = updatedData.filter(
      (item) => item.availability?.toLowerCase() === "available"
    ).length;
    const maintenance = updatedData.filter(
      (item) => item.availability?.toLowerCase() === "maintenance"
    ).length;
    const pending = updatedData.filter(
      (item) => item?.verification?.status === "in_progress"
    ).length;

    return { total, active, available, maintenance, pending };
  }, [updatedData]);

  if (loading && !updatedData.length && !error) return <Loader />;

  if (error) {
    return (
      <AuthGuard>
        <Wrapper>
          <div className="rounded-2xl border border-rose-200/80 bg-rose-50/80 px-4 py-3 text-sm text-rose-700 shadow-sm">
            Error loading vehicles: {error}
          </div>
        </Wrapper>
      </AuthGuard>
    );
  }

  return (
    <AuthGuard>
      <Wrapper>
        <div className="flex flex-col gap-5">
          <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-gradient-to-r from-slate-50 via-cyan-50 to-emerald-50 p-4 shadow-sm">
            <div className="pointer-events-none absolute inset-0 opacity-70 mix-blend-soft-light">
              <div className="absolute -top-24 -left-10 h-52 w-52 rounded-full bg-cyan-200/40 blur-3xl" />
              <div className="absolute -bottom-28 right-0 h-52 w-52 rounded-full bg-emerald-200/40 blur-3xl" />
            </div>

            <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/90 shadow-md shadow-cyan-200 ring-1 ring-white/80">
                  <Sparkles className="h-6 w-6 text-cyan-600" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                    Vehicle inventory
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold leading-tight text-slate-900 md:text-3xl">
                    Fleet Overview
                  </h2>
                  <p className="mt-2 max-w-xl text-sm text-slate-600">
                    Monitor vehicle availability, verification, and activation.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative mt-5 grid grid-cols-1 gap-3 md:grid-cols-5">
              <div className="flex flex-col gap-1 rounded-2xl bg-white/80 p-3 shadow-sm ring-1 ring-slate-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">
                  Total Vehicles
                </p>
                <p className="text-2xl font-semibold text-slate-900">
                  {stats.total}
                </p>
                <p className="text-xs text-slate-500">All vehicles.</p>
              </div>
              <div className="flex flex-col gap-1 rounded-2xl bg-emerald-50/70 p-3 shadow-sm ring-1 ring-emerald-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-emerald-700">
                  Active
                </p>
                <p className="text-2xl font-semibold text-emerald-700">
                  {stats.active}
                </p>
                <p className="text-xs text-emerald-700/80">
                  Currently active.
                </p>
              </div>
              <div className="flex flex-col gap-1 rounded-2xl bg-blue-50/70 p-3 shadow-sm ring-1 ring-blue-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-blue-700">
                  Available
                </p>
                <p className="text-2xl font-semibold text-blue-700">
                  {stats.available}
                </p>
                <p className="text-xs text-blue-700/80">
                  Ready to serve.
                </p>
              </div>
              <div className="flex flex-col gap-1 rounded-2xl bg-amber-50/70 p-3 shadow-sm ring-1 ring-amber-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-amber-700">
                  Maintenance
                </p>
                <p className="text-2xl font-semibold text-amber-700">
                  {stats.maintenance}
                </p>
                <p className="text-xs text-amber-700/80">
                  Under service.
                </p>
              </div>
              <div className="flex flex-col gap-1 rounded-2xl bg-rose-50/70 p-3 shadow-sm ring-1 ring-rose-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-rose-700">
                  Pending Verification
                </p>
                <p className="text-2xl font-semibold text-rose-700">
                  {stats.pending}
                </p>
                <p className="text-xs text-rose-700/80">
                  Awaiting review.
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
