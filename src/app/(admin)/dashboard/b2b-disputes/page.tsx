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
import { Gavel } from "lucide-react";

const columns = [
    { key: "_id", label: "Dispute ID", sortable: true },
    {
        key: "tripId",
        label: "Trip ID",
        sortable: true,
    },
    {
        key: "raisedBy.name",
        label: "Raised By",
        sortable: true,
        transform: (_value: any, row: any) =>
            row?.raisedBy?.name || row?.raisedBy?.email || row?.raisedBy?._id || "-",
    },
    {
        key: "raisedRole",
        label: "Role",
        sortable: true,
        transform: "capitalize",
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
        key: "reason",
        label: "Reason",
        sortable: true,
    },
    {
        key: "resolvedAt",
        label: "Resolved At",
        isDateTime: true,
        sortable: true,
    },
    { key: "createdAt", label: "Created On", isDateTime: true, sortable: true },
];

const filterOptions = [
    { label: "Trip ID", value: "tripId" },
    { label: "Raised By", value: "raisedBy.name" },
    { label: "Role", value: "raisedRole" },
    { label: "Status", value: "status" },
];

const formatHours = (hours: number) => {
    if (!Number.isFinite(hours)) return "0h";
    if (hours < 24) return `${hours.toFixed(1)}h`;
    const days = Math.floor(hours / 24);
    return `${days}d ${Math.round(hours - days * 24)}h`;
};

export default function B2bDisputesPage() {
    const formType = "B2bDisputes";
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
        const inReview = updatedData.filter(
            (item) => item.status?.toLowerCase() === "in_review"
        ).length;
        const resolved = updatedData.filter(
            (item) => item.status?.toLowerCase() === "resolved"
        ).length;
        const rejected = updatedData.filter(
            (item) => item.status?.toLowerCase() === "rejected"
        ).length;
        const byRole = updatedData.reduce((acc: Record<string, number>, item) => {
            const key = item.raisedRole || "unknown";
            acc[key] = (acc[key] || 0) + 1;
            return acc;
        }, {});
        const avgResolutionHours = (() => {
            const resolvedItems = updatedData.filter((item) => item.resolvedAt);
            if (!resolvedItems.length) return 0;
            const totalHours = resolvedItems.reduce((sum, item) => {
                const createdAt = new Date(item.createdAt).getTime();
                const resolvedAt = new Date(item.resolvedAt).getTime();
                if (!createdAt || !resolvedAt) return sum;
                return sum + (resolvedAt - createdAt) / (1000 * 60 * 60);
            }, 0);
            return totalHours / resolvedItems.length;
        })();

        return { total, open, inReview, resolved, rejected, byRole, avgResolutionHours };
    }, [updatedData]);

    if (loading && !updatedData.length && !error) return <Loader />;

    if (error) {
        return (
            <AuthGuard>
                <Wrapper>
                    <div className="rounded-2xl border border-rose-200/80 bg-rose-50/80 px-4 py-3 text-sm text-rose-700 shadow-sm">
                        Error loading disputes: {error}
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
                            <div className="absolute -top-24 -left-10 h-52 w-52 rounded-full bg-orange-200/40 blur-3xl" />
                            <div className="absolute -bottom-28 right-0 h-52 w-52 rounded-full bg-rose-200/40 blur-3xl" />
                        </div>

                        <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                            <div className="flex items-start gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/90 shadow-md shadow-orange-200 ring-1 ring-white/80">
                                    <Gavel className="h-6 w-6 text-orange-600" />
                                </div>
                                <div>
                                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                                        B2B Support
                                    </p>
                                    <h2 className="mt-1 text-2xl font-semibold leading-tight text-slate-900 md:text-3xl">
                                        Dispute Management
                                    </h2>
                                    <p className="mt-2 max-w-xl text-sm text-slate-600">
                                        Review and resolve disputes raised by agents or drivers regarding trips and payments.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="relative mt-5 grid grid-cols-1 gap-3 md:grid-cols-4">
                            <div className="flex flex-col gap-1 rounded-2xl bg-white/80 p-3 shadow-sm ring-1 ring-slate-100">
                                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">
                                    Total Disputes
                                </p>
                                <p className="text-2xl font-semibold text-slate-900">
                                    {stats.total}
                                </p>
                                <p className="text-xs text-slate-500">
                                    Avg resolution {formatHours(stats.avgResolutionHours)}.
                                </p>
                            </div>
                            <div className="flex flex-col gap-1 rounded-2xl bg-amber-50/70 p-3 shadow-sm ring-1 ring-amber-100">
                                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-amber-700">
                                    Open
                                </p>
                                <p className="text-2xl font-semibold text-amber-700">
                                    {stats.open}
                                </p>
                                <p className="text-xs text-amber-700/80">
                                    Awaiting review.
                                </p>
                            </div>
                            <div className="flex flex-col gap-1 rounded-2xl bg-blue-50/70 p-3 shadow-sm ring-1 ring-blue-100">
                                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-blue-700">
                                    In Review
                                </p>
                                <p className="text-2xl font-semibold text-blue-700">
                                    {stats.inReview}
                                </p>
                                <p className="text-xs text-blue-700/80">
                                    Investigating.
                                </p>
                            </div>
                            <div className="flex flex-col gap-1 rounded-2xl bg-emerald-50/70 p-3 shadow-sm ring-1 ring-emerald-100">
                                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-emerald-700">
                                    Resolved
                                </p>
                                <p className="text-2xl font-semibold text-emerald-700">
                                    {stats.resolved}
                                </p>
                                <p className="text-xs text-emerald-700/80">
                                    Successfully closed.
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
