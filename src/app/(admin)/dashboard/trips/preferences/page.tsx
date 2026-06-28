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
    key: "requirements.vehicleTypes",
    label: "Vehicle Types",
    sortable: true,
    transform: (value: any) =>
      Array.isArray(value) ? value.join(", ") : value || "-",
  },
  {
    key: "requirements.minRating",
    label: "Min Rating",
    sortable: true,
  },
  {
    key: "requirements.acRequired",
    label: "AC Required",
    sortable: true,
    transform: (value: any) => (value ? "Yes" : "No"),
  },
  {
    key: "requirements.luggageCapacity",
    label: "Luggage",
    sortable: true,
  },
  {
    key: "requirements.genderPreference",
    label: "Gender Preference",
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
  { key: "createdAt", label: "Created On", isDateTime: true, sortable: true },
];

const filterOptions = [
  { label: "Origin", value: "origin.city" },
  { label: "Destination", value: "destination.city" },
  { label: "Vehicle Type", value: "requirements.vehicleTypes" },
  { label: "AC Required", value: "requirements.acRequired" },
  { label: "Gender Preference", value: "requirements.genderPreference" },
  { label: "Status", value: "status" },
];

export default function TripPreferencesPage() {
  const formType = "B2bTripPreferences";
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
    const acRequired = updatedData.filter(
      (item) => item?.requirements?.acRequired
    ).length;
    const anyGender = updatedData.filter(
      (item) => item?.requirements?.genderPreference === "any"
    ).length;
    const maleOnly = updatedData.filter(
      (item) => item?.requirements?.genderPreference === "male"
    ).length;
    const femaleOnly = updatedData.filter(
      (item) => item?.requirements?.genderPreference === "female"
    ).length;
    const rated = updatedData.filter(
      (item) => (item?.requirements?.minRating || 0) > 0
    ).length;

    return { total, acRequired, anyGender, maleOnly, femaleOnly, rated };
  }, [updatedData]);

  if (loading && !updatedData.length && !error) return <Loader />;

  if (error) {
    return (
      <AuthGuard>
        <Wrapper>
          <div className="rounded-2xl border border-rose-200/80 bg-rose-50/80 px-4 py-3 text-sm text-rose-700 shadow-sm">
            Error loading trip preferences: {error}
          </div>
        </Wrapper>
      </AuthGuard>
    );
  }

  return (
    <AuthGuard>
      <Wrapper>
        <div className="flex flex-col gap-5">
          <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-gradient-to-r from-fuchsia-50 via-pink-50 to-rose-50 p-4 shadow-sm">
            <div className="pointer-events-none absolute inset-0 opacity-70 mix-blend-soft-light">
              <div className="absolute -top-24 -left-10 h-52 w-52 rounded-full bg-fuchsia-200/40 blur-3xl" />
              <div className="absolute -bottom-28 right-0 h-52 w-52 rounded-full bg-rose-200/40 blur-3xl" />
            </div>

            <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/90 shadow-md shadow-rose-200 ring-1 ring-white/80">
                  <Sparkles className="h-6 w-6 text-rose-600" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                    Trip preferences
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold leading-tight text-slate-900 md:text-3xl">
                    Requirement Insights
                  </h2>
                  <p className="mt-2 max-w-xl text-sm text-slate-600">
                    Understand vehicle requirements and driver preferences at a glance.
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
                  Trips with requirements.
                </p>
              </div>
              <div className="flex flex-col gap-1 rounded-2xl bg-blue-50/70 p-3 shadow-sm ring-1 ring-blue-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-blue-700">
                  AC Required
                </p>
                <p className="text-2xl font-semibold text-blue-700">
                  {stats.acRequired}
                </p>
                <p className="text-xs text-blue-700/80">
                  Trips needing AC.
                </p>
              </div>
              <div className="flex flex-col gap-1 rounded-2xl bg-amber-50/70 p-3 shadow-sm ring-1 ring-amber-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-amber-700">
                  Rated Drivers
                </p>
                <p className="text-2xl font-semibold text-amber-700">
                  {stats.rated}
                </p>
                <p className="text-xs text-amber-700/80">
                  Minimum rating specified.
                </p>
              </div>
              <div className="flex flex-col gap-1 rounded-2xl bg-emerald-50/70 p-3 shadow-sm ring-1 ring-emerald-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-emerald-700">
                  Any Gender
                </p>
                <p className="text-2xl font-semibold text-emerald-700">
                  {stats.anyGender}
                </p>
                <p className="text-xs text-emerald-700/80">
                  No gender restriction.
                </p>
              </div>
            </div>
            <div className="relative mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="flex flex-col gap-1 rounded-2xl bg-slate-50/80 p-3 shadow-sm ring-1 ring-slate-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-600">
                  Male Only
                </p>
                <p className="text-2xl font-semibold text-slate-800">
                  {stats.maleOnly}
                </p>
                <p className="text-xs text-slate-500">
                  Trips preferring male drivers.
                </p>
              </div>
              <div className="flex flex-col gap-1 rounded-2xl bg-slate-50/80 p-3 shadow-sm ring-1 ring-slate-100">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-600">
                  Female Only
                </p>
                <p className="text-2xl font-semibold text-slate-800">
                  {stats.femaleOnly}
                </p>
                <p className="text-xs text-slate-500">
                  Trips preferring female drivers.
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
