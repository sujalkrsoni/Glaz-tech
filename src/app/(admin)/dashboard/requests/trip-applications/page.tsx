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
  { key: "_id", label: "Application ID", sortable: true },
  {
    key: "trip._id",
    label: "Trip ID",
    sortable: true,
  },
  {
    key: "agentAccount.name",
    label: "Agent",
    sortable: true,
    transform: (_value: any, row: any) =>
      row?.agentAccount?.name || row?.agentAccount?.email || row?.agentAccount?._id || "-",
  },
  {
    key: "driverAccount.name",
    label: "Driver",
    sortable: true,
    transform: (_value: any, row: any) =>
      row?.driverAccount?.name || row?.driverAccount?.email || row?.driverAccount?._id || "-",
  },
  {
    key: "requestedSeats",
    label: "Seats",
    sortable: true,
  },
  {
    key: "offeredPrice",
    label: "Offered Price",
    sortable: true,
    transform: (value: any, row: any) => `${row.currency || "INR"} ${value || 0}`,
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
    key: "respondedAt",
    label: "Responded At",
    isDateTime: true,
    sortable: true,
  },
  { key: "createdAt", label: "Created On", isDateTime: true, sortable: true },
];

const filterOptions = [
  { label: "Agent", value: "agentAccount.name" },
  { label: "Driver", value: "driverAccount.name" },
  { label: "Trip ID", value: "trip._id" },
  { label: "Status", value: "status" },
];

export default function TripApplicationsPage() {
  const formType = "B2bTripApplications";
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
    const pending = updatedData.filter(
      (item) => item.status?.toLowerCase() === "pending"
    ).length;
    const accepted = updatedData.filter(
      (item) => item.status?.toLowerCase() === "accepted"
    ).length;
    const rejected = updatedData.filter(
      (item) => item.status?.toLowerCase() === "rejected"
    ).length;
    const cancelled = updatedData.filter(
      (item) => item.status?.toLowerCase() === "cancelled"
    ).length;
    const totalSeats = updatedData.reduce(
      (sum, item) => sum + (item.requestedSeats || 0),
      0
    );
    const totalOffers = updatedData.reduce(
      (sum, item) => sum + (item.offeredPrice || 0),
      0
    );

    return { total, pending, accepted, rejected, cancelled, totalSeats, totalOffers };
  }, [updatedData]);

  if (loading && !updatedData.length && !error) return <Loader />;

  if (error) {
    return (
      <AuthGuard>
        <Wrapper>
          <div className="rounded-2xl border border-rose-200/80 bg-rose-50/80 px-4 py-3 text-sm text-rose-700 shadow-sm">
            Error loading trip applications: {error}
          </div>
        </Wrapper>
      </AuthGuard>
    );
  }

  return (
    <AuthGuard>
      <Wrapper>
        <div className="flex flex-col gap-5">
          <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-gradient-to-r from-amber-50 via-orange-50 to-rose-50 p-4 shadow-sm">
            <div className="pointer-events-none absolute inset-0 opacity-70 mix-blend-soft-light">
              <div className="absolute -top-24 -left-10 h-52 w-52 rounded-full bg-amber-200/40 blur-3xl" />
              <div className="absolute -bottom-28 right-0 h-52 w-52 rounded-full bg-rose-200/40 blur-3xl" />
            </div>

            <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/90 shadow-md shadow-amber-200 ring-1 ring-white/80">
                  <Sparkles className="h-6 w-6 text-amber-600" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                    Trip applications
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold leading-tight text-slate-900 md:text-3xl">
                    Application Overview
                  </h2>
                  <p className="mt-2 max-w-xl text-sm text-slate-600">
                    Monitor driver requests and acceptance outcomes.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative mt-5 grid grid-cols-1 gap-3 md:grid-cols-4">
              <div className="flex flex-col gap-1 rounded-2xl bg-white/80 p-3 shadow-sm ring-1 ring-slate-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">
                  Total Applications
                </p>
                <p className="text-2xl font-semibold text-slate-900">
                  {stats.total}
                </p>
                <p className="text-xs text-slate-500">
                  {stats.pending} pending.
                </p>
              </div>
              <div className="flex flex-col gap-1 rounded-2xl bg-emerald-50/70 p-3 shadow-sm ring-1 ring-emerald-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-emerald-700">
                  Accepted
                </p>
                <p className="text-2xl font-semibold text-emerald-700">
                  {stats.accepted}
                </p>
                <p className="text-xs text-emerald-700/80">
                  Trips confirmed.
                </p>
              </div>
              <div className="flex flex-col gap-1 rounded-2xl bg-rose-50/70 p-3 shadow-sm ring-1 ring-rose-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-rose-700">
                  Rejected
                </p>
                <p className="text-2xl font-semibold text-rose-700">
                  {stats.rejected}
                </p>
                <p className="text-xs text-rose-700/80">
                  Declined requests.
                </p>
              </div>
              <div className="flex flex-col gap-1 rounded-2xl bg-amber-50/70 p-3 shadow-sm ring-1 ring-amber-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-amber-700">
                  Cancelled
                </p>
                <p className="text-2xl font-semibold text-amber-700">
                  {stats.cancelled}
                </p>
                <p className="text-xs text-amber-700/80">
                  Withdrawn by drivers.
                </p>
              </div>
            </div>
            <div className="relative mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="flex flex-col gap-1 rounded-2xl bg-indigo-50/70 p-3 shadow-sm ring-1 ring-indigo-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-indigo-700">
                  Seats Requested
                </p>
                <p className="text-2xl font-semibold text-indigo-700">
                  {stats.totalSeats}
                </p>
                <p className="text-xs text-indigo-700/80">
                  Total requested seats.
                </p>
              </div>
              <div className="flex flex-col gap-1 rounded-2xl bg-sky-50/80 p-3 shadow-sm ring-1 ring-sky-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-sky-700">
                  Total Offers
                </p>
                <p className="text-2xl font-semibold text-sky-700">
                  INR {stats.totalOffers.toFixed(0)}
                </p>
                <p className="text-xs text-sky-700/80">
                  Sum of offered prices.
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
