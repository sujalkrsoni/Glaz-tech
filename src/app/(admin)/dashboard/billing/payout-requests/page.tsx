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
  { key: "_id", label: "Request ID", sortable: true },
  {
    key: "commission._id",
    label: "Commission ID",
    sortable: true,
    transform: (_value: any, row: any) => row?.commission?._id || "-",
  },
  {
    key: "tripId",
    label: "Trip ID",
    sortable: true,
  },
  {
    key: "agent.name",
    label: "Agent",
    sortable: true,
    transform: (_value: any, row: any) =>
      row?.agent?.name || row?.agent?.email || row?.agent?._id || "-",
  },
  {
    key: "amount",
    label: "Amount",
    sortable: true,
    transform: (value: any, row: any) =>
      `${row.currency || "INR"} ${value || 0}`,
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
    key: "payoutReference",
    label: "Payout Ref",
    sortable: true,
  },
  {
    key: "requestedAt",
    label: "Requested At",
    isDateTime: true,
    sortable: true,
  },
  {
    key: "processedAt",
    label: "Processed At",
    isDateTime: true,
    sortable: true,
  },
  {
    key: "paidAt",
    label: "Paid At",
    isDateTime: true,
    sortable: true,
  },
  { key: "createdAt", label: "Created On", isDateTime: true, sortable: true },
];

const filterOptions = [
  { label: "Trip ID", value: "tripId" },
  { label: "Agent", value: "agent.name" },
  { label: "Status", value: "status" },
  { label: "Payout Ref", value: "payoutReference" },
];

export default function PayoutRequestsPage() {
  const formType = "B2bPayoutRequests";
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
    const byStatus = updatedData.reduce(
      (acc: Record<string, number>, item: any) => {
        const key = item.status || "unknown";
        acc[key] = (acc[key] || 0) + 1;
        return acc;
      },
      {},
    );
    const totalAmount = updatedData.reduce(
      (sum, item) => sum + (item.amount || 0),
      0,
    );
    return { total, byStatus, totalAmount };
  }, [updatedData]);

  if (loading && !updatedData.length && !error) return <Loader />;

  if (error) {
    return (
      <AuthGuard>
        <Wrapper>
          <div className="rounded-2xl border border-rose-200/80 bg-rose-50/80 px-4 py-3 text-sm text-rose-700 shadow-sm">
            Error loading payout requests: {error}
          </div>
        </Wrapper>
      </AuthGuard>
    );
  }

  return (
    <AuthGuard>
      <Wrapper>
        <div className="flex flex-col gap-5">
          <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-gradient-to-r from-emerald-50 via-slate-50 to-amber-50 p-4 shadow-sm">
            <div className="pointer-events-none absolute inset-0 opacity-70 mix-blend-soft-light">
              <div className="absolute -top-24 -left-10 h-52 w-52 rounded-full bg-emerald-200/40 blur-3xl" />
              <div className="absolute -bottom-28 right-0 h-52 w-52 rounded-full bg-amber-200/40 blur-3xl" />
            </div>

            <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/90 shadow-md shadow-emerald-200 ring-1 ring-white/80">
                  <Sparkles className="h-6 w-6 text-emerald-600" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                    Payout requests
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold leading-tight text-slate-900 md:text-3xl">
                    Payout Overview
                  </h2>
                  <p className="mt-2 max-w-xl text-sm text-slate-600">
                    Review and action agent payout requests.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
              <div className="flex flex-col gap-1 rounded-2xl bg-white/80 p-3 shadow-sm ring-1 ring-slate-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">
                  Total Requests
                </p>
                <p className="text-2xl font-semibold text-slate-900">
                  {stats.total}
                </p>
              </div>
              <div className="flex flex-col gap-1 rounded-2xl bg-white/80 p-3 shadow-sm ring-1 ring-slate-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">
                  Approved/Requested
                </p>
                <p className="text-2xl font-semibold text-slate-900">
                  {(stats.byStatus?.approved || 0) +
                    (stats.byStatus?.requested || 0)}
                </p>
              </div>
              <div className="flex flex-col gap-1 rounded-2xl bg-white/80 p-3 shadow-sm ring-1 ring-slate-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">
                  Total Amount
                </p>
                <p className="text-2xl font-semibold text-slate-900">
                  INR {stats.totalAmount || 0}
                </p>
              </div>
            </div>
          </div>

          <TableComponent
            type={formType}
            data={updatedData}
            columns={columns as any}
            filterOptions={filterOptions}
            operationsAllowed={operationsAllowed}
            pagination_data={paginationData as any}
          />
        </div>
      </Wrapper>
    </AuthGuard>
  );
}
