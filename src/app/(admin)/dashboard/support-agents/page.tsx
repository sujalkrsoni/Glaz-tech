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
    key: "name",
    label: "Name",
    sortable: true,
    image: true,
    imageWithKey: "profilePictureUrl",
  },
  {
    key: "email",
    label: "Email",
    sortable: true,
  },
  {
    key: "mobile",
    label: "Mobile",
    fallback: "-",
  },
  {
    key: "department",
    label: "Department",
    fallback: "-",
  },
  {
    key: "location",
    label: "Location",
    fallback: "-",
  },
  {
    key: "availability",
    label: "Availability",
    transform: "capitalize",
    multiPurposeProps: { type: "label" },
    isMultiPurpose: true,
  },
  {
    key: "activeTickets",
    label: "Active Tickets",
    fallback: "0",
  },
  {
    key: "resolvedTickets",
    label: "Resolved Tickets",
    fallback: "0",
  },
  {
    key: "activeLeads",
    label: "Active Leads",
    fallback: "0",
  },
  {
    key: "leadCapacity",
    label: "Lead Capacity",
    fallback: "-",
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
  { label: "Name", value: "name" },
  { label: "Email", value: "email" },
  { label: "Department", value: "department" },
  { label: "Location", value: "location" },
];

export default function SupportAgentsPage() {
  const formType = "SupportAgent";
  const { user } = useAuth();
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

  const loadData = async () => {
    try {
      setLoading(true);
      const resp: any = await Fetch(
        endpoints.SupportAgent.url,
        {},
        8000,
        true,
        false
      );
      const payload = resp?.data ?? resp ?? {};
      setData(payload?.result ?? payload);
      setPagination(payload?.pagination);
    } catch (error) {
      console.error("Error loading agents:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  if (loading && !data) return <Loader />;

  return (
    <AuthGuard>
      <Wrapper>
        <TableComponent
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
