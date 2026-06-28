"use client";

import { useMemo } from "react";
import useFetch from "@/hooks/useFetch";
import AuthGuard from "@/components/AuthGuard";
import Loader from "@/components/common/Loader";
import Wrapper from "@/components/common/Wrapper";
import { Sparkles } from "lucide-react";

export default function OperationalReportsPage() {
  const { data, loading, error } = useFetch("OperationalReports");

  const stats = useMemo(() => {
    const payload = data?.data || {};
    return {
      trips: payload.trips || 0,
      activeTrips: payload.activeTrips || 0,
      commissions: payload.commissions || 0,
      penalties: payload.penalties || 0,
      disputes: payload.disputes || 0,
      accounts: payload.accounts || 0,
    };
  }, [data]);

  if (loading && !data && !error) return <Loader />;

  if (error) {
    return (
      <AuthGuard>
        <Wrapper>
          <div className="rounded-2xl border border-rose-200/80 bg-rose-50/80 px-4 py-3 text-sm text-rose-700 shadow-sm">
            Error loading reports: {error}
          </div>
        </Wrapper>
      </AuthGuard>
    );
  }

  return (
    <AuthGuard>
      <Wrapper>
        <div className="flex flex-col gap-5">
          <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-gradient-to-r from-slate-50 via-emerald-50 to-sky-50 p-4 shadow-sm">
            <div className="pointer-events-none absolute inset-0 opacity-70 mix-blend-soft-light">
              <div className="absolute -top-24 -left-10 h-52 w-52 rounded-full bg-emerald-200/40 blur-3xl" />
              <div className="absolute -bottom-28 right-0 h-52 w-52 rounded-full bg-sky-200/40 blur-3xl" />
            </div>

            <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/90 shadow-md shadow-emerald-200 ring-1 ring-white/80">
                  <Sparkles className="h-6 w-6 text-emerald-600" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                    Operational reports
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold leading-tight text-slate-900 md:text-3xl">
                    Platform Insights
                  </h2>
                  <p className="mt-2 max-w-xl text-sm text-slate-600">
                    Snapshot of B2B activity across trips, disputes, and payouts.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
              <div className="flex flex-col gap-1 rounded-2xl bg-white/80 p-3 shadow-sm ring-1 ring-slate-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">
                  Total Trips
                </p>
                <p className="text-2xl font-semibold text-slate-900">
                  {stats.trips}
                </p>
                <p className="text-xs text-slate-500">
                  Active: {stats.activeTrips}
                </p>
              </div>
              <div className="flex flex-col gap-1 rounded-2xl bg-emerald-50/70 p-3 shadow-sm ring-1 ring-emerald-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-emerald-700">
                  Commissions
                </p>
                <p className="text-2xl font-semibold text-emerald-700">
                  {stats.commissions}
                </p>
                <p className="text-xs text-emerald-700/80">
                  Penalties: {stats.penalties}
                </p>
              </div>
              <div className="flex flex-col gap-1 rounded-2xl bg-rose-50/70 p-3 shadow-sm ring-1 ring-rose-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-rose-700">
                  Disputes
                </p>
                <p className="text-2xl font-semibold text-rose-700">
                  {stats.disputes}
                </p>
                <p className="text-xs text-rose-700/80">
                  Accounts: {stats.accounts}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Wrapper>
    </AuthGuard>
  );
}
