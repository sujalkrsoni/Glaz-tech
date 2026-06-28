"use client";

import { useMemo } from "react";
import { Sparkles } from "lucide-react";
import useFetch from "@/hooks/useFetch";
import { endpoints } from "@/data/endpoints";
import AuthGuard from "@/components/AuthGuard";
import Loader from "@/components/common/Loader";
import { useAuth } from "@/context/AuthContext";
import Wrapper from "@/components/common/Wrapper";
import TableComponent from "@/components/common/Table";
import { resolveOperationsAllowed } from "@/hooks/general";

const columns = [
  { key: "_id", label: "Subscription ID", sortable: true },
  {
    key: "account",
    label: "Account",
    sortable: true,
    transform: (value: any) => {
      if (typeof value === "object" && value !== null) {
        return value?.name || value?.email || value?._id || "-";
      }
      return value || "-";
    },
  },
  {
    key: "account.agentProfile.companyName",
    label: "Agency/Company",
    sortable: true,
    transform: (_value: any, row: any) => {
      return (
        row?.account?.agentProfile?.companyName ||
        row?.account?.ownerProfile?.agencyName ||
        "-"
      );
    },
  },
  {
    key: "account.email",
    label: "Account Email",
    sortable: true,
    transform: (value: any) => value || "-",
  },
  {
    key: "role",
    label: "Role",
    sortable: true,
    transform: "capitalize",
  },
  {
    key: "planSnapshot.name",
    label: "Plan Name",
    sortable: true,
    transform: (value: any) => value || "-",
  },
  {
    key: "planSnapshot.interval",
    label: "Interval",
    sortable: true,
    transform: "capitalize",
  },
  {
    key: "planSnapshot.durationDays",
    label: "Duration (Days)",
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
    key: "startAt",
    label: "Start Date",
    isDateTime: true,
    sortable: true,
  },
  {
    key: "endAt",
    label: "End Date",
    isDateTime: true,
  },
  {
    key: "amount",
    label: "Amount",
    sortable: true,
    transform: (value: any, row: any) =>
      `${row.currency || row.planSnapshot?.currency || "INR"} ${value || 0}`,
  },
  {
    key: "autoRenew",
    label: "Auto Renew",
    sortable: true,
    transform: (value: any) => (value ? "Yes" : "No"),
  },
  {
    key: "paymentProvider",
    label: "Payment Provider",
    sortable: true,
  },
  {
    key: "paymentReference",
    label: "Payment Reference",
    sortable: true,
  },
  {
    key: "createdAt",
    label: "Created On",
    isDateTime: true,
    sortable: true,
  },
  {
    key: "updatedAt",
    label: "Updated On",
    isDateTime: true,
    sortable: true,
  },
];

const filterOptions = [
  { label: "Account", value: "account" },
  { label: "Role", value: "role" },
  { label: "Status", value: "status" },
  { label: "Interval", value: "planSnapshot.interval" },
  { label: "Agency/Company", value: "account.agentProfile.companyName" },
  { label: "Owner Agency", value: "account.ownerProfile.agencyName" },
  { label: "Account Name", value: "account.name" },
  { label: "Account Email", value: "account.email" },
];

export default function SubscriptionsPage() {
  const formType = "Subscription";
  const { data, loading, error } = useFetch(formType);

  // Handle different response structures
  const { updatedData, paginationData } = useMemo(() => {
    let updatedData: any[] = [];
    let paginationData = null;

    if (data) {
      if (Array.isArray(data?.data)) {
        // Direct array response
        updatedData = data.data;
      } else if (data?.data?.result) {
        // Paginated response with result
        updatedData = Array.isArray(data.data.result) ? data.data.result : [];
        paginationData = data.data.pagination;
      } else if (data?.data) {
        // Single object or other structure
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

  // Calculate stats
  const stats = useMemo(() => {
    const total = updatedData.length;
    const active = updatedData.filter(
      (sub) => sub.status?.toLowerCase() === "active"
    ).length;
    const expired = updatedData.filter(
      (sub) => sub.status?.toLowerCase() === "expired"
    ).length;
    const pending = updatedData.filter(
      (sub) => sub.status?.toLowerCase() === "pending"
    ).length;
    const cancelled = updatedData.filter(
      (sub) => sub.status?.toLowerCase() === "cancelled"
    ).length;
    const suspended = updatedData.filter(
      (sub) => sub.status?.toLowerCase() === "suspended"
    ).length;

    // Count unique accounts
    const uniqueAccounts = new Set(
      updatedData
        .map((sub) => {
          if (typeof sub.account === "object" && sub.account !== null) {
            return sub.account._id || sub.account;
          }
          return sub.account;
        })
        .filter(Boolean)
    ).size;

    return {
      total,
      active,
      expired,
      pending,
      cancelled,
      suspended,
      uniqueAccounts,
    };
  }, [updatedData]);

  if (loading && !updatedData.length && !error) return <Loader />;

  if (error) {
    return (
      <AuthGuard>
        <Wrapper>
          <div className="rounded-2xl border border-rose-200/80 bg-rose-50/80 px-4 py-3 text-sm text-rose-700 shadow-sm">
            Error loading B2B subscriptions: {error}
          </div>
        </Wrapper>
      </AuthGuard>
    );
  }

  return (
    <AuthGuard>
      <Wrapper>
        <div className="flex flex-col gap-5">
          {/* STATS SECTION */}
          <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-gradient-to-r from-sky-50 via-indigo-50 to-pink-50 p-4 shadow-sm">
            {/* Subtle gradient blobs */}
            <div className="pointer-events-none absolute inset-0 opacity-70 mix-blend-soft-light">
              <div className="absolute -top-24 -left-10 h-52 w-52 rounded-full bg-sky-200/40 blur-3xl" />
              <div className="absolute -bottom-28 right-0 h-52 w-52 rounded-full bg-indigo-200/40 blur-3xl" />
            </div>

            <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/90 shadow-md shadow-sky-200 ring-1 ring-white/80">
                  <Sparkles className="h-6 w-6 text-sky-600" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                    B2B subscriptions
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold leading-tight text-slate-900 md:text-3xl">
                    Subscription Overview
                  </h2>
                  <p className="mt-2 max-w-xl text-sm text-slate-600">
                    Monitor and manage all B2B subscriptions across the
                    platform.
                  </p>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="relative mt-5 grid grid-cols-1 gap-3 md:grid-cols-4">
              <div className="flex flex-col gap-1 rounded-2xl bg-white/80 p-3 shadow-sm ring-1 ring-slate-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">
                  Total Subscriptions
                </p>
                <p className="text-2xl font-semibold text-slate-900">
                  {stats.total}
                </p>
                <p className="text-xs text-slate-500">
                  All subscriptions in the system.
                </p>
              </div>
              <div className="flex flex-col gap-1 rounded-2xl bg-emerald-50/70 p-3 shadow-sm ring-1 ring-emerald-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-emerald-700">
                  Active Subscriptions
                </p>
                <p className="text-2xl font-semibold text-emerald-700">
                  {stats.active}
                </p>
                <p className="text-xs text-emerald-700/80">
                  Currently active subscriptions.
                </p>
              </div>
              <div className="flex flex-col gap-1 rounded-2xl bg-amber-50/70 p-3 shadow-sm ring-1 ring-amber-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-amber-700">
                  Pending Subscriptions
                </p>
                <p className="text-2xl font-semibold text-amber-700">
                  {stats.pending}
                </p>
                <p className="text-xs text-amber-700/80">
                  Awaiting activation or approval.
                </p>
              </div>
              <div className="flex flex-col gap-1 rounded-2xl bg-indigo-50/80 p-3 shadow-sm ring-1 ring-indigo-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-indigo-700">
                  Unique Accounts
                </p>
                <p className="text-2xl font-semibold text-indigo-700">
                  {stats.uniqueAccounts}
                </p>
                <p className="text-xs text-indigo-700/80">
                  Distinct accounts with subscriptions.
                </p>
              </div>
            </div>
          </div>

          {/* TABLE */}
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
