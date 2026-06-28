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
  { key: "_id", label: "Commission ID", sortable: true },
  {
    key: "tripId",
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
    key: "ownerAccount.name",
    label: "Owner",
    sortable: true,
    transform: (_value: any, row: any) =>
      row?.ownerAccount?.name || row?.ownerAccount?.email || row?.ownerAccount?._id || "-",
  },
  {
    key: "amountTotal",
    label: "Total Amount",
    sortable: true,
    transform: (value: any, row: any) => `${row.currency || "INR"} ${value || 0}`,
  },
  {
    key: "platformFee",
    label: "Platform Fee",
    sortable: true,
    transform: (value: any, row: any) => `${row.currency || "INR"} ${value || 0}`,
  },
  {
    key: "agentAmount",
    label: "Agent Amount",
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
    key: "holdUntil",
    label: "Hold Until",
    isDateTime: true,
    sortable: true,
  },
  {
    key: "releasedAt",
    label: "Released At",
    isDateTime: true,
    sortable: true,
  },
  {
    key: "forfeitedAt",
    label: "Forfeited At",
    isDateTime: true,
    sortable: true,
  },
  {
    key: "refundedAt",
    label: "Refunded At",
    isDateTime: true,
    sortable: true,
  },
  { key: "createdAt", label: "Created On", isDateTime: true, sortable: true },
];

const filterOptions = [
  { label: "Trip ID", value: "tripId" },
  { label: "Agent", value: "agentAccount.name" },
  { label: "Driver", value: "driverAccount.name" },
  { label: "Owner", value: "ownerAccount.name" },
  { label: "Status", value: "status" },
];

export default function SettlementsPage() {
  const formType = "B2bSettlements";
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
    const byStatus = updatedData.reduce((acc: Record<string, number>, item: any) => {
      const key = item.status || "unknown";
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {});
    const totalAmount = updatedData.reduce(
      (sum, item) => sum + (item.amountTotal || 0),
      0
    );
    const totalPlatform = updatedData.reduce(
      (sum, item) => sum + (item.platformFee || 0),
      0
    );
    const totalAgent = updatedData.reduce(
      (sum, item) => sum + (item.agentAmount || 0),
      0
    );

    return { total, byStatus, totalAmount, totalPlatform, totalAgent };
  }, [updatedData]);

  if (loading && !updatedData.length && !error) return <Loader />;

  if (error) {
    return (
      <AuthGuard>
        <Wrapper>
          <div className="rounded-2xl border border-rose-200/80 bg-rose-50/80 px-4 py-3 text-sm text-rose-700 shadow-sm">
            Error loading settlements: {error}
          </div>
        </Wrapper>
      </AuthGuard>
    );
  }

  return (
    <AuthGuard>
      <Wrapper>
        <div className="flex flex-col gap-5">
          <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-gradient-to-r from-emerald-50 via-slate-50 to-cyan-50 p-4 shadow-sm">
            <div className="pointer-events-none absolute inset-0 opacity-70 mix-blend-soft-light">
              <div className="absolute -top-24 -left-10 h-52 w-52 rounded-full bg-emerald-200/40 blur-3xl" />
              <div className="absolute -bottom-28 right-0 h-52 w-52 rounded-full bg-cyan-200/40 blur-3xl" />
            </div>

            <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/90 shadow-md shadow-emerald-200 ring-1 ring-white/80">
                  <Sparkles className="h-6 w-6 text-emerald-600" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                    Transactions & settlements
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold leading-tight text-slate-900 md:text-3xl">
                    Commission Overview
                  </h2>
                  <p className="mt-2 max-w-xl text-sm text-slate-600">
                    Track settlement lifecycle, fees, and payouts.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative mt-5 grid grid-cols-1 gap-3 md:grid-cols-4">
              <div className="flex flex-col gap-1 rounded-2xl bg-white/80 p-3 shadow-sm ring-1 ring-slate-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">
                  Total Records
                </p>
                <p className="text-2xl font-semibold text-slate-900">
                  {stats.total}
                </p>
                <p className="text-xs text-slate-500">
                  {Object.entries(stats.byStatus)
                    .map(([key, value]) => `${key}: ${value}`)
                    .join(" • ") || "No status data"}
                </p>
              </div>
              <div className="flex flex-col gap-1 rounded-2xl bg-emerald-50/70 p-3 shadow-sm ring-1 ring-emerald-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-emerald-700">
                  Total Amount
                </p>
                <p className="text-2xl font-semibold text-emerald-700">
                  INR {stats.totalAmount.toFixed(0)}
                </p>
                <p className="text-xs text-emerald-700/80">
                  Gross commission total.
                </p>
              </div>
              <div className="flex flex-col gap-1 rounded-2xl bg-cyan-50/70 p-3 shadow-sm ring-1 ring-cyan-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-cyan-700">
                  Platform Fees
                </p>
                <p className="text-2xl font-semibold text-cyan-700">
                  INR {stats.totalPlatform.toFixed(0)}
                </p>
                <p className="text-xs text-cyan-700/80">
                  Total platform fees.
                </p>
              </div>
              <div className="flex flex-col gap-1 rounded-2xl bg-indigo-50/70 p-3 shadow-sm ring-1 ring-indigo-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-indigo-700">
                  Agent Payouts
                </p>
                <p className="text-2xl font-semibold text-indigo-700">
                  INR {stats.totalAgent.toFixed(0)}
                </p>
                <p className="text-xs text-indigo-700/80">
                  Total agent share.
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
