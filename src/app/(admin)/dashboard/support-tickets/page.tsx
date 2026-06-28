"use client";

import { useEffect, useMemo, useState } from "react";
import AuthGuard from "@/components/AuthGuard";
import Loader from "@/components/common/Loader";
import Wrapper from "@/components/common/Wrapper";
import TableComponent from "@/components/common/Table";
import { endpoints } from "@/data/endpoints";
import { useAuth } from "@/context/AuthContext";
import { resolveOperationsAllowed } from "@/hooks/general";
import { Fetch } from "@/hooks/apiUtils";

const columns = [
  {
    key: "title",
    label: "Title",
    sortable: true,
    length: 80,
  },
  {
    key: "status",
    label: "Status",
    transform: "capitalize",
    multiPurposeProps: { type: "label" },
    isMultiPurpose: true,
  },
  {
    key: "priority",
    label: "Priority",
    transform: "capitalize",
    multiPurposeProps: { type: "label" },
    isMultiPurpose: true,
  },
  {
    key: "assigneeName",
    label: "Assigned To",
    fallback: "Unassigned",
  },
  {
    key: "assigneeEmail",
    label: "Agent Email",
    fallback: "-",
  },
  {
    key: "requesterFirstName",
    label: "Requester",
    fallback: "-",
    transform: (value: any, row: any) => {
      const firstName = row.requesterFirstName || "";
      const lastName = row.requesterLastName || "";
      return `${firstName} ${lastName}`.trim() || "-";
    },
  },
  {
    key: "requesterEmail",
    label: "Requester Email",
    fallback: "-",
  },
  {
    key: "dueDate",
    label: "Due Date",
    isDateTime: true,
    fallback: "-",
  },
  {
    key: "createdAt",
    label: "Created On",
    isDateTime: true,
    sortable: true,
  },
  {
    key: "resolutionDate",
    label: "Resolved On",
    isDateTime: true,
    fallback: "-",
  },
];

const filterOptions = [
  { label: "Title", value: "title" },
  { label: "Status", value: "status" },
  { label: "Priority", value: "priority" },
  { label: "Requester Email", value: "requesterEmail" },
  { label: "Assignee Email", value: "assigneeEmail" },
];

const STATUS_TABS = [
  { key: "all", label: "All" },
  { key: "open", label: "Open" },
  { key: "in_progress", label: "In Progress" },
  { key: "on_hold", label: "On Hold" },
  { key: "resolved", label: "Resolved" },
  { key: "closed", label: "Closed" },
];

export default function SupportTicketsPage() {
  const formType = "Ticket";
  const { user } = useAuth();
  const [status, setStatus] = useState("all");
  const [data, setData] = useState<any>(null);
  const [pagination, setPagination] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const baseOps = useMemo(
    () => resolveOperationsAllowed(user, formType),
    [user, formType]
  );
  const operationsAllowed =
    (baseOps && Object.keys(baseOps).length > 0
      ? baseOps
      : endpoints[formType]?.operations) || {};

  const loadData = async (nextStatus = status) => {
    try {
      setLoading(true);
      const resp: any = await Fetch(
        endpoints.Ticket.url,
        nextStatus !== "all" ? { status: nextStatus } : {},
        8000,
        true,
        false
      );
      const payload = resp?.data ?? resp ?? {};
      setData(payload?.result ?? payload);
      setPagination(payload?.pagination);
    } catch (error) {
      console.error("Error loading tickets:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData(status);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  if (loading && !data) return <Loader />;

  const statusQuery = status !== "all" ? `?status=${status}` : "";

  return (
    <AuthGuard>
      <Wrapper>
        <div className="flex items-center gap-2 mb-4 flex-wrap">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setStatus(tab.key)}
              className={`rounded-full px-3 py-1 text-sm font-medium border ${
                status === tab.key
                  ? "bg-primary text-white border-primary"
                  : "bg-white text-gray-700 border-gray-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <TableComponent
          id={statusQuery}
          type={formType}
          columns={columns as any}
          data={data}
          filterOptions={filterOptions}
          pagination_data={pagination}
          operationsAllowed={operationsAllowed}
        />
      </Wrapper>
    </AuthGuard>
  );
}
