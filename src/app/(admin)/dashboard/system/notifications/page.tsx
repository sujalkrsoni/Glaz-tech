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
  { key: "_id", label: "Notification ID", sortable: true },
  { key: "title", label: "Title", sortable: true },
  { key: "type", label: "Type", sortable: true },
  {
    key: "status",
    label: "Status",
    sortable: true,
    transform: "capitalize",
    isMultiPurpose: true,
    multiPurposeProps: { type: "label" },
  },
  {
    key: "to.role",
    label: "Target Role",
    sortable: true,
    transform: "capitalize",
  },
  {
    key: "readAt",
    label: "Read At",
    isDateTime: true,
    sortable: true,
  },
  { key: "createdAt", label: "Created On", isDateTime: true, sortable: true },
];

const filterOptions = [
  { label: "Title", value: "title" },
  { label: "Type", value: "type" },
  { label: "Status", value: "status" },
  { label: "Target Role", value: "to.role" },
];

export default function SystemNotificationsPage() {
  const formType = "SystemNotifications";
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
    const unread = updatedData.filter(
      (item) => item.status?.toLowerCase() === "unread"
    ).length;
    const read = updatedData.filter(
      (item) => item.status?.toLowerCase() === "read"
    ).length;
    const deleted = updatedData.filter(
      (item) => item.status?.toLowerCase() === "deleted"
    ).length;

    return { total, unread, read, deleted };
  }, [updatedData]);

  if (loading && !updatedData.length && !error) return <Loader />;

  if (error) {
    return (
      <AuthGuard>
        <Wrapper>
          <div className="rounded-2xl border border-rose-200/80 bg-rose-50/80 px-4 py-3 text-sm text-rose-700 shadow-sm">
            Error loading notifications: {error}
          </div>
        </Wrapper>
      </AuthGuard>
    );
  }

  return (
    <AuthGuard>
      <Wrapper>
        <div className="flex flex-col gap-5">
          <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-gradient-to-r from-slate-50 via-indigo-50 to-blue-50 p-4 shadow-sm">
            <div className="pointer-events-none absolute inset-0 opacity-70 mix-blend-soft-light">
              <div className="absolute -top-24 -left-10 h-52 w-52 rounded-full bg-indigo-200/40 blur-3xl" />
              <div className="absolute -bottom-28 right-0 h-52 w-52 rounded-full bg-blue-200/40 blur-3xl" />
            </div>

            <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/90 shadow-md shadow-indigo-200 ring-1 ring-white/80">
                  <Sparkles className="h-6 w-6 text-indigo-600" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                    System alerts
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold leading-tight text-slate-900 md:text-3xl">
                    Notifications Overview
                  </h2>
                  <p className="mt-2 max-w-xl text-sm text-slate-600">
                    Track unread notices and system-wide announcements.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative mt-5 grid grid-cols-1 gap-3 md:grid-cols-4">
              <div className="flex flex-col gap-1 rounded-2xl bg-white/80 p-3 shadow-sm ring-1 ring-slate-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">
                  Total
                </p>
                <p className="text-2xl font-semibold text-slate-900">
                  {stats.total}
                </p>
              </div>
              <div className="flex flex-col gap-1 rounded-2xl bg-blue-50/70 p-3 shadow-sm ring-1 ring-blue-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-blue-700">
                  Unread
                </p>
                <p className="text-2xl font-semibold text-blue-700">
                  {stats.unread}
                </p>
              </div>
              <div className="flex flex-col gap-1 rounded-2xl bg-emerald-50/70 p-3 shadow-sm ring-1 ring-emerald-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-emerald-700">
                  Read
                </p>
                <p className="text-2xl font-semibold text-emerald-700">
                  {stats.read}
                </p>
              </div>
              <div className="flex flex-col gap-1 rounded-2xl bg-slate-50/70 p-3 shadow-sm ring-1 ring-slate-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-600">
                  Archived
                </p>
                <p className="text-2xl font-semibold text-slate-800">
                  {stats.deleted}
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
