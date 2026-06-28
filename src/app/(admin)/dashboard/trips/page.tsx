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
  { key: "_id", label: "Trip ID", sortable: true },
  {
    key: "agentAccount.name",
    label: "Agent",
    sortable: true,
    transform: (_value: any, row: any) =>
      row?.agentAccount?.name || row?.agentAccount?.email || row?.agentAccount?._id || "-",
  },
  {
    key: "origin.city",
    label: "Origin",
    sortable: true,
    transform: (_value: any, row: any) =>
      row?.origin?.city || row?.origin?.state || "-",
  },
  {
    key: "destination.city",
    label: "Destination",
    sortable: true,
    transform: (_value: any, row: any) =>
      row?.destination?.city || row?.destination?.state || "-",
  },
  {
    key: "tripType",
    label: "Trip Type",
    sortable: true,
    transform: "capitalize",
  },
  {
    key: "departureAt",
    label: "Departure",
    isDateTime: true,
    sortable: true,
  },
  {
    key: "status",
    label: "Status",
    sortable: true,
    transform: "capitalize",
    isMultiPurpose: true,
    multiPurposeProps: { type: "label" },
  },
  {
    key: "driverStatus",
    label: "Driver Status",
    sortable: true,
    transform: "capitalize",
  },
  {
    key: "agentStatus",
    label: "Agent Status",
    sortable: true,
    transform: "capitalize",
  },
  {
    key: "paymentStatus",
    label: "Payment",
    sortable: true,
    transform: "capitalize",
  },
  {
    key: "priority",
    label: "Priority",
    sortable: true,
    transform: "capitalize",
  },
  {
    key: "seats",
    label: "Seats",
    sortable: true,
  },
  {
    key: "applicationsCount",
    label: "Applications",
    sortable: true,
  },
  {
    key: "isVisible",
    label: "Visible",
    sortable: true,
    transform: (value: any) => (value ? "Yes" : "No"),
  },
  { key: "createdAt", label: "Created On", isDateTime: true, sortable: true },
  { key: "updatedAt", label: "Updated On", isDateTime: true, sortable: true },
];

const filterOptions = [
  { label: "Agent", value: "agentAccount.name" },
  { label: "Origin", value: "origin.city" },
  { label: "Destination", value: "destination.city" },
  { label: "Trip Type", value: "tripType" },
  { label: "Status", value: "status" },
  { label: "Payment", value: "paymentStatus" },
  { label: "Priority", value: "priority" },
];

export default function TripsPage() {
  const formType = "B2bTrips";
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
    const open = updatedData.filter(
      (item) => item.status?.toLowerCase() === "open"
    ).length;
    const locked = updatedData.filter(
      (item) => item.status?.toLowerCase() === "locked"
    ).length;
    const completed = updatedData.filter(
      (item) => item.status?.toLowerCase() === "completed"
    ).length;
    const cancelled = updatedData.filter(
      (item) => item.status?.toLowerCase() === "cancelled"
    ).length;
    const visible = updatedData.filter((item) => item.isVisible).length;
    const totalSeats = updatedData.reduce(
      (sum, item) => sum + (item.seats || 0),
      0
    );
    const expectedRevenue = updatedData.reduce((sum, item) => {
      const value = item?.pricing?.expectedTotal ?? 0;
      return sum + (Number.isFinite(value) ? value : 0);
    }, 0);

    return {
      total,
      open,
      locked,
      completed,
      cancelled,
      visible,
      totalSeats,
      expectedRevenue,
    };
  }, [updatedData]);

  if (loading && !updatedData.length && !error) return <Loader />;

  if (error) {
    return (
      <AuthGuard>
        <Wrapper>
          <div className="rounded-2xl border border-rose-200/80 bg-rose-50/80 px-4 py-3 text-sm text-rose-700 shadow-sm">
            Error loading trips: {error}
          </div>
        </Wrapper>
      </AuthGuard>
    );
  }

  return (
    <AuthGuard>
      <Wrapper>
        <div className="flex flex-col gap-5">
          <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-gradient-to-r from-sky-50 via-teal-50 to-emerald-50 p-4 shadow-sm">
            <div className="pointer-events-none absolute inset-0 opacity-70 mix-blend-soft-light">
              <div className="absolute -top-24 -left-10 h-52 w-52 rounded-full bg-sky-200/40 blur-3xl" />
              <div className="absolute -bottom-28 right-0 h-52 w-52 rounded-full bg-emerald-200/40 blur-3xl" />
            </div>

            <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/90 shadow-md shadow-sky-200 ring-1 ring-white/80">
                  <Sparkles className="h-6 w-6 text-sky-600" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                    Trip listings
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold leading-tight text-slate-900 md:text-3xl">
                    Trips Overview
                  </h2>
                  <p className="mt-2 max-w-xl text-sm text-slate-600">
                    Track trip lifecycle, visibility, and booking activity.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative mt-5 grid grid-cols-1 gap-3 md:grid-cols-4">
              <div className="flex flex-col gap-1 rounded-2xl bg-white/80 p-3 shadow-sm ring-1 ring-slate-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">
                  Total Trips
                </p>
                <p className="text-2xl font-semibold text-slate-900">
                  {stats.total}
                </p>
                <p className="text-xs text-slate-500">
                  {stats.visible} currently visible.
                </p>
              </div>
              <div className="flex flex-col gap-1 rounded-2xl bg-emerald-50/70 p-3 shadow-sm ring-1 ring-emerald-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-emerald-700">
                  Open
                </p>
                <p className="text-2xl font-semibold text-emerald-700">
                  {stats.open}
                </p>
                <p className="text-xs text-emerald-700/80">
                  Accepting driver bids.
                </p>
              </div>
              <div className="flex flex-col gap-1 rounded-2xl bg-amber-50/70 p-3 shadow-sm ring-1 ring-amber-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-amber-700">
                  Locked
                </p>
                <p className="text-2xl font-semibold text-amber-700">
                  {stats.locked}
                </p>
                <p className="text-xs text-amber-700/80">
                  Awaiting completion.
                </p>
              </div>
              <div className="flex flex-col gap-1 rounded-2xl bg-rose-50/70 p-3 shadow-sm ring-1 ring-rose-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-rose-700">
                  Cancelled
                </p>
                <p className="text-2xl font-semibold text-rose-700">
                  {stats.cancelled}
                </p>
                <p className="text-xs text-rose-700/80">
                  Trips marked cancelled.
                </p>
              </div>
            </div>
            <div className="relative mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="flex flex-col gap-1 rounded-2xl bg-indigo-50/70 p-3 shadow-sm ring-1 ring-indigo-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-indigo-700">
                  Total Seats
                </p>
                <p className="text-2xl font-semibold text-indigo-700">
                  {stats.totalSeats}
                </p>
                <p className="text-xs text-indigo-700/80">
                  Seats requested across all trips.
                </p>
              </div>
              <div className="flex flex-col gap-1 rounded-2xl bg-sky-50/80 p-3 shadow-sm ring-1 ring-sky-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-sky-700">
                  Expected Revenue
                </p>
                <p className="text-2xl font-semibold text-sky-700">
                  INR {stats.expectedRevenue.toFixed(0)}
                </p>
                <p className="text-xs text-sky-700/80">
                  From expected totals.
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
