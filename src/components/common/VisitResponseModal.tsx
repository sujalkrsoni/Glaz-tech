"use client";

import dayjs from "dayjs";
import Modal from "./Modal";
import Loader from "./Loader";
import { Fetch } from "@/hooks/apiUtils";
import { FiFileText } from "react-icons/fi";
import { AiOutlineLink } from "react-icons/ai";
import { useEffect, useMemo, useState } from "react";

interface VisitResponseModalProps {
  visitId?: string;
  isVisible: boolean;
  onClose: () => void;
}

type VisitDealer = {
  name: string;
  code?: string;
  phone?: string;
  email?: string;
  status: string;
  notes?: string;
  priority?: number;
  lockedAt?: string;
  checkInTime?: string;
  checkOutTime?: string;
  checkInLocation?: any;
  checkInHistory?: any[];
  checkOutLocation?: any;
  checkOutHistory?: any[];
  checkInAddress?: string;
  checkOutAddress?: string;
  plannedWindowEnd?: string;
  plannedWindowStart?: string;
  mapPoints?: Array<{
    lat: number;
    lng: number;
    at?: string;
    label: string;
    address?: string;
  }>;
  travelStats?: {
    legs: number;
    totalKm: number;
    longestKm: number;
  };
};

interface VisitDetailPayload {
  id?: string;
  notes?: string;
  status?: string;
  territory?: string;
  visitDate?: string;
  beatPlanName?: string;
  dealers: VisitDealer[];
  salesPersonName?: string;
}

type VisitResponseItem = {
  _id: string;
  message: string;
  responder?: any;
  createdAt?: string;
  responderModel?: string;
  attachments?: Array<{ url: string; label?: string }>;
};

type VisitThread = {
  question: any;
  responses: VisitResponseItem[];
};

const toLabel = (value?: string) =>
  value
    ? value.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
    : "—";

const formatWindow = (start?: string, end?: string) => {
  if (!start && !end) return "Not set";
  if (start && end) return `${start} - ${end}`;
  return start || end || "Not set";
};

const formatDateTime = (value?: string) =>
  value ? dayjs(value).format("DD MMM YYYY, hh:mm A") : "—";

const formatTime = (value?: string) =>
  value ? dayjs(value).format("hh:mm A") : "—";

const transformDailyVisit = (payload: any): VisitDetailPayload => {
  const selections = Array.isArray(payload?.selections)
    ? payload.selections
    : [];

  const dealers: VisitDealer[] = selections.map((entry: any) => {
    const dealer = entry?.dealer || {};
    const normaliseLocation = (location?: any) =>
      location?.lat && location?.lng
        ? {
            lat: Number(location.lat),
            lng: Number(location.lng),
            address: location.address,
            accuracy: location.accuracy,
          }
        : undefined;

    const checkIns =
      Array.isArray(entry?.checkInHistory) && entry.checkInHistory.length
        ? entry.checkInHistory
        : entry?.checkIn
        ? [entry.checkIn]
        : [];
    const checkOuts =
      Array.isArray(entry?.checkOutHistory) && entry.checkOutHistory.length
        ? entry.checkOutHistory
        : entry?.checkOut
        ? [entry.checkOut]
        : [];

    const mapPoints: VisitDealer["mapPoints"] = [];
    const pushPoint = (loc: any, label: string, at?: string) => {
      const lat = Number(loc?.lat);
      const lng = Number(loc?.lng);
      if (Number.isNaN(lat) || Number.isNaN(lng)) return;
      mapPoints.push({
        lat,
        lng,
        at,
        label,
        address: loc?.address,
      });
    };

    checkIns.forEach((ci: any, idx: number) =>
      pushPoint(ci?.location, `Check-in ${idx + 1}`, ci?.at)
    );
    checkOuts.forEach((co: any, idx: number) =>
      pushPoint(co?.location, `Check-out ${idx + 1}`, co?.at)
    );

    const haversineKm = (
      a: { lat: number; lng: number },
      b: { lat: number; lng: number }
    ) => {
      const toRad = (deg: number) => (deg * Math.PI) / 180;
      const R = 6371;
      const dLat = toRad(b.lat - a.lat);
      const dLon = toRad(b.lng - a.lng);
      const lat1 = toRad(a.lat);
      const lat2 = toRad(b.lat);
      const h =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1) *
          Math.cos(lat2) *
          Math.sin(dLon / 2) *
          Math.sin(dLon / 2);
      return 2 * R * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
    };

    const sortedPoints = [...mapPoints].sort((a, b) => {
      const aTime = a.at ? new Date(a.at).getTime() : 0;
      const bTime = b.at ? new Date(b.at).getTime() : 0;
      return aTime - bTime;
    });

    let totalKm = 0;
    let longestKm = 0;
    for (let i = 1; i < sortedPoints.length; i++) {
      const dist = haversineKm(sortedPoints[i - 1], sortedPoints[i]);
      if (!Number.isNaN(dist)) {
        totalKm += dist;
        longestKm = Math.max(longestKm, dist);
      }
    }

    return {
      name: dealer?.name || dealer?.code || "Dealer",
      code: dealer?.code,
      phone: dealer?.phone,
      email: dealer?.email,
      status: entry?.status || "scheduled",
      priority: entry?.priority,
      lockedAt: entry?.lockedAt,
      plannedWindowStart: entry?.plannedWindowStart,
      plannedWindowEnd: entry?.plannedWindowEnd,
      checkInTime: entry?.checkIn?.at,
      checkOutTime: entry?.checkOut?.at,
      checkInAddress: entry?.checkIn?.location?.address,
      checkOutAddress: entry?.checkOut?.location?.address,
      checkInLocation: normaliseLocation(entry?.checkIn?.location),
      checkOutLocation: normaliseLocation(entry?.checkOut?.location),
      checkInHistory: checkIns.map((ci: any) => ({
        at: ci?.at,
        notes: ci?.notes,
        location: normaliseLocation(ci?.location),
      })),
      checkOutHistory: checkOuts.map((co: any) => ({
        at: co?.at,
        notes: co?.notes,
        location: normaliseLocation(co?.location),
      })),
      mapPoints: sortedPoints,
      travelStats: {
        totalKm,
        longestKm,
        legs: Math.max(sortedPoints.length - 1, 0),
      },
      notes: entry?.notes || entry?.checkIn?.notes || entry?.checkOut?.notes,
    };
  });

  return {
    id: payload?._id,
    status: payload?.status,
    territory: payload?.territory,
    visitDate: payload?.visitDate,
    beatPlanName:
      payload?.beatPlan?.name ||
      (typeof payload?.beatPlan === "string" ? payload.beatPlan : undefined),
    salesPersonName:
      payload?.salesPerson?.name ||
      payload?.salesPerson?.code ||
      (typeof payload?.salesPerson === "string"
        ? payload.salesPerson
        : undefined),
    notes: payload?.notes,
    dealers,
  };
};

const StatCard = ({
  label,
  value,
  helper,
}: {
  label: string;
  value: string | number;
  helper?: string;
}) => (
  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
    <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
      {label}
    </p>
    <p className="mt-2 text-2xl font-semibold text-slate-900">{value}</p>
    {helper && <p className="mt-1 text-sm text-slate-600">{helper}</p>}
  </div>
);

const InfoRow = ({
  label,
  value,
}: {
  label: string;
  value?: string | number;
}) => (
  <div className="space-y-1 rounded-2xl border border-slate-200 bg-slate-50 p-4">
    <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{label}</p>
    <p className="text-sm text-slate-800">{value ?? "—"}</p>
  </div>
);

const VisitResponseModal: React.FC<VisitResponseModalProps> = ({
  visitId,
  isVisible,
  onClose,
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");
  const [responsesLoading, setResponsesLoading] = useState(false);
  const [responsesError, setResponsesError] = useState<string>("");
  const [data, setData] = useState<VisitDetailPayload | null>(null);
  const [responses, setResponses] = useState<VisitResponseItem[]>([]);
  const [threads, setThreads] = useState<VisitThread[]>([]);

  useEffect(() => {
    const fetchDetails = async () => {
      if (!visitId || !isVisible) return;
      setLoading(true);
      setError("");
      setResponses([]);
      setResponsesError("");
      setResponsesLoading(true);
      setThreads([]);
      try {
        const [response, respList]: any = await Promise.all([
          Fetch(`/api/sales/daily-visits/${visitId}`, {}, 15000, true, false),
          Fetch(
            `/api/questions/visit/${visitId}/responses?limit=50`,
            {},
            15000,
            true,
            false
          ),
        ]);

        if (response?.success && response?.data) {
          setData(transformDailyVisit(response.data));
        } else {
          setError(response?.message || "Unable to load visit info");
        }

        if (respList?.success && respList?.data) {
          const items = Array.isArray(respList.data?.items)
            ? respList.data.items
            : Array.isArray(respList.data)
            ? respList.data
            : [];
          setResponses(items);
          const incomingThreads = Array.isArray(respList.data?.threads)
            ? respList.data.threads
            : [];
          setThreads(incomingThreads);
        } else {
          setResponsesError(respList?.message || "Unable to load responses");
        }
      } catch (err: any) {
        setError(err?.message || "Unable to load visit info");
        setResponsesError(err?.message || "Unable to load responses");
      } finally {
        setLoading(false);
        setResponsesLoading(false);
      }
    };
    fetchDetails();
  }, [visitId, isVisible]);

  const stats = useMemo(() => {
    if (!data) {
      return { total: 0, checkedIn: 0, checkedOut: 0, pending: 0 };
    }
    const total = data.dealers.length;
    const checkedIn = data.dealers.filter((d) => {
      const status = typeof d.status === "string" ? d.status.toLowerCase() : "";
      return ["checked_in", "checked_out", "completed"].includes(status);
    }).length;
    const checkedOut = data.dealers.filter((d) => {
      const status = typeof d.status === "string" ? d.status.toLowerCase() : "";
      return ["checked_out", "completed"].includes(status);
    }).length;
    const pending = Math.max(total - checkedIn, 0);
    return { total, checkedIn, checkedOut, pending };
  }, [data]);

  const mapLocation = useMemo(() => {
    const firstSelection = data?.dealers?.find(
      (dealer: any) => dealer.checkInAddress || dealer.checkOutAddress
    );
    if (!firstSelection) return null;
    const checkInLoc: any = firstSelection.checkInLocation || {};
    const checkOutLoc: any = firstSelection.checkOutLocation || {};
    const lat = checkInLoc.lat ?? checkOutLoc.lat;
    const lng = checkInLoc.lng ?? checkOutLoc.lng;
    const address =
      firstSelection.checkInAddress ||
      firstSelection.checkOutAddress ||
      checkInLoc.address ||
      checkOutLoc.address;
    if (lat === undefined || lng === undefined) return null;
    return { lat, lng, address };
  }, [data?.dealers]);

  return (
    <Modal width="w-[90vw] sm:w-[80vw]" isVisible={isVisible} onClose={onClose}>
      <div className="space-y-6 rounded-2xl bg-white p-2 text-slate-800">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
              Daily Visit Details
            </p>
            <h2 className="text-xl font-semibold text-slate-900">
              {data?.beatPlanName || "Daily Visit"}
            </h2>
            {data?.visitDate && (
              <p className="text-sm text-slate-500">
                {dayjs(data.visitDate).format("DD MMM YYYY")}
              </p>
            )}
          </div>
          <div className="text-right text-sm text-slate-500 space-y-1">
            {data?.salesPersonName && (
              <p>
                <span className="font-semibold text-slate-800">
                  Sales Owner:
                </span>{" "}
                {data.salesPersonName}
              </p>
            )}
            {data?.territory && (
              <p>
                <span className="font-semibold text-slate-800">Territory:</span>{" "}
                {data.territory}
              </p>
            )}
            {data?.status && (
              <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                {toLabel(data.status)}
              </span>
            )}
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader />
          </div>
        ) : error ? (
          <div className="rounded-2xl bg-rose-50 p-4 text-sm text-rose-700 border border-rose-100">
            {error}
          </div>
        ) : (
          <>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard
                label="Total Dealers"
                value={stats.total}
                helper={data?.beatPlanName}
              />
              <StatCard
                label="Checked-in"
                value={stats.checkedIn}
                helper={
                  stats.pending ? `${stats.pending} pending` : "All checked in"
                }
              />
              <StatCard
                label="Checked-out"
                value={stats.checkedOut}
                helper={
                  stats.checkedOut
                    ? `${stats.total - stats.checkedOut} yet to check-out`
                    : "No check-outs yet"
                }
              />
              <StatCard
                label="Status"
                value={data?.status ? toLabel(data.status) : "Unknown"}
                helper={data?.territory || "No territory set"}
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <InfoRow
                label="Visit Date"
                value={
                  data?.visitDate
                    ? dayjs(data.visitDate).format("DD MMM YYYY")
                    : "—"
                }
              />
              <InfoRow label="Plan / Beat" value={data?.beatPlanName || "—"} />
              <InfoRow
                label="Sales Person"
                value={data?.salesPersonName || "—"}
              />
              <InfoRow label="Territory" value={data?.territory || "—"} />
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
                Sales Person Details
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                <InfoRow label="Name" value={data?.salesPersonName || "—"} />
                <InfoRow label="Territory" value={data?.territory || "—"} />
                <InfoRow label="Beat Plan" value={data?.beatPlanName || "—"} />
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
                Notes
              </p>
              <p className="mt-2 text-sm text-slate-800">
                {data?.notes?.trim() ||
                  "No additional notes recorded for this visit."}
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                    Dealer Stops
                  </p>
                  <p className="text-sm text-slate-600">
                    {data?.dealers?.length
                      ? "Check-in and check-out history"
                      : "No dealers assigned"}
                  </p>
                </div>
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                {data?.dealers?.length === 0 && (
                  <p className="text-sm text-slate-600">
                    No dealers linked to this visit.
                  </p>
                )}
                {data?.dealers?.map((dealer, index) => (
                  <div
                    key={`${dealer.name}-${dealer.code || index}`}
                    className="space-y-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-lg font-semibold text-slate-900">
                          {dealer.name}
                        </p>
                        <p className="text-xs text-slate-500">
                          {dealer.code ? `Code: ${dealer.code}` : "Dealer"}
                        </p>
                        {(dealer.phone || dealer.email) && (
                          <p className="text-xs text-slate-500">
                            {[dealer.phone, dealer.email]
                              .filter(Boolean)
                              .join(" · ")}
                          </p>
                        )}
                      </div>
                      <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                        {toLabel(dealer.status)}
                      </span>
                    </div>

                    <div className="grid gap-2 sm:grid-cols-2">
                      <InfoRow
                        label="Planned Window"
                        value={formatWindow(
                          dealer.plannedWindowStart,
                          dealer.plannedWindowEnd
                        )}
                      />
                      <InfoRow
                        label="Priority"
                        value={
                          dealer.priority ? `#${dealer.priority}` : "Not set"
                        }
                      />
                      <InfoRow
                        label="Check-in"
                        value={formatTime(dealer.checkInTime)}
                      />
                      <InfoRow
                        label="Check-out"
                        value={formatTime(dealer.checkOutTime)}
                      />
                      <InfoRow
                        label="Check-in Location"
                        value={dealer.checkInAddress || "Not captured"}
                      />
                      <InfoRow
                        label="Check-out Location"
                        value={dealer.checkOutAddress || "Not captured"}
                      />
                      <InfoRow
                        label="Locked At"
                        value={formatDateTime(dealer.lockedAt)}
                      />
                      <InfoRow label="Notes" value={dealer.notes || "—"} />
                    </div>

                    {dealer.mapPoints?.length ? (
                      <div className="space-y-3 rounded-xl border border-slate-100 bg-white p-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
                              Route & Map
                            </p>
                            <p className="text-xs text-slate-500">
                              {dealer.mapPoints.length} geo points ·{" "}
                              {dealer.travelStats?.legs ?? 0} legs
                            </p>
                          </div>
                          <div className="text-right text-xs text-slate-600">
                            <p>
                              Total:{" "}
                              {(dealer.travelStats?.totalKm ?? 0).toFixed(2)} km
                            </p>
                            <p>
                              Longest:{" "}
                              {(dealer.travelStats?.longestKm ?? 0).toFixed(2)}{" "}
                              km
                            </p>
                          </div>
                        </div>
                        <div className="grid gap-3 md:grid-cols-5 items-start">
                          <div className="md:col-span-3 rounded-lg border border-slate-100 overflow-hidden">
                            <iframe
                              className="w-full h-56"
                              src={
                                dealer.mapPoints.length === 1
                                  ? `https://www.google.com/maps?q=${dealer.mapPoints[0].lat},${dealer.mapPoints[0].lng}&z=15&output=embed`
                                  : `https://www.google.com/maps?q=${dealer.mapPoints
                                      .map((loc) => `${loc.lat},${loc.lng}`)
                                      .join("|")}&z=13&output=embed`
                              }
                              loading="lazy"
                              allowFullScreen
                              title="Dealer route"
                              referrerPolicy="no-referrer-when-downgrade"
                            />
                          </div>
                          <div className="md:col-span-2 space-y-2 text-xs text-slate-700">
                            {dealer.mapPoints.map((loc, idx) => (
                              <div
                                key={`${loc.lat}-${loc.lng}-${idx}`}
                                className="rounded-lg border border-slate-100 bg-slate-50 p-2"
                              >
                                <p className="text-sm font-semibold text-slate-800">
                                  {loc.label || `Stop ${idx + 1}`}
                                </p>
                                <p className="text-slate-500">
                                  {loc.at
                                    ? dayjs(loc.at).format("DD MMM, h:mm A")
                                    : "No timestamp"}
                                </p>
                                <p className="text-slate-500 truncate">
                                  {loc.address ||
                                    `${loc.lat.toFixed(4)}, ${loc.lng.toFixed(
                                      4
                                    )}`}
                                </p>
                                <a
                                  href={`https://www.google.com/maps/search/?api=1&query=${loc.lat},${loc.lng}`}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1 text-indigo-600 hover:text-indigo-500"
                                >
                                  <AiOutlineLink /> Open
                                </a>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : null}

                    {(dealer.checkInHistory?.length ||
                      dealer.checkOutHistory?.length) && (
                      <div className="space-y-2 rounded-xl bg-slate-50 border border-slate-100 p-3">
                        <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
                          Check-in / Check-out History
                        </p>
                        <div className="grid gap-2 sm:grid-cols-2 text-sm">
                          <div className="space-y-1">
                            <p className="text-xs font-semibold text-slate-600">
                              Check-ins
                            </p>
                            {dealer.checkInHistory?.length ? (
                              dealer.checkInHistory.map(
                                (ci: any, ciIdx: number) => (
                                  <div
                                    key={`ci-${ciIdx}-${ci?.at || ciIdx}`}
                                    className="rounded-lg border border-white bg-white p-2 text-xs text-slate-700"
                                  >
                                    <p className="font-semibold text-slate-800">
                                      {formatDateTime(ci?.at)}
                                    </p>
                                    <p className="text-slate-500">
                                      {ci?.location?.address ||
                                        (ci?.location?.lat && ci?.location?.lng
                                          ? `${ci.location.lat}, ${ci.location.lng}`
                                          : "No location")}
                                    </p>
                                    {ci?.notes && (
                                      <p className="text-slate-500">
                                        {ci.notes}
                                      </p>
                                    )}
                                  </div>
                                )
                              )
                            ) : (
                              <p className="text-xs text-slate-500">
                                No check-ins
                              </p>
                            )}
                          </div>
                          <div className="space-y-1">
                            <p className="text-xs font-semibold text-slate-600">
                              Check-outs
                            </p>
                            {dealer.checkOutHistory?.length ? (
                              dealer.checkOutHistory.map(
                                (co: any, coIdx: number) => (
                                  <div
                                    key={`co-${coIdx}-${co?.at || coIdx}`}
                                    className="rounded-lg border border-white bg-white p-2 text-xs text-slate-700"
                                  >
                                    <p className="font-semibold text-slate-800">
                                      {formatDateTime(co?.at)}
                                    </p>
                                    <p className="text-slate-500">
                                      {co?.location?.address ||
                                        (co?.location?.lat && co?.location?.lng
                                          ? `${co.location.lat}, ${co.location.lng}`
                                          : "No location")}
                                    </p>
                                    {co?.notes && (
                                      <p className="text-slate-500">
                                        {co.notes}
                                      </p>
                                    )}
                                  </div>
                                )
                              )
                            ) : (
                              <p className="text-xs text-slate-500">
                                No check-outs
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-3 lg:grid-cols-3">
              <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm lg:col-span-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                      Responses
                    </p>
                    <p className="text-sm text-slate-600">
                      Threaded messages for this visit
                    </p>
                  </div>
                  {responsesLoading && <Loader />}
                </div>
                {responsesError && (
                  <p className="mt-2 rounded-lg bg-rose-50 p-2 text-sm text-rose-700 border border-rose-100">
                    {responsesError}
                  </p>
                )}
                {!responsesError &&
                  responses.length === 0 &&
                  !responsesLoading && (
                    <p className="mt-3 text-sm text-slate-600">
                      No responses recorded yet.
                    </p>
                  )}
                <div className="mt-3 space-y-4">
                  {threads.length > 0 &&
                    threads.map((thread, idx) => {
                      const latest = thread.responses?.[0];
                      return (
                        <div
                          key={thread.question?._id || idx}
                          className="rounded-xl border border-indigo-100 bg-indigo-50/40 p-3"
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-xs uppercase tracking-[0.25em] text-indigo-600">
                                Question
                              </p>
                              <p className="text-sm font-semibold text-indigo-900">
                                {thread.question?.text ||
                                  thread.question?.title ||
                                  "Thread"}
                              </p>
                            </div>
                            {latest?.createdAt && (
                              <p className="text-xs text-indigo-600">
                                Latest:{" "}
                                {dayjs(latest.createdAt).format(
                                  "DD MMM, hh:mm A"
                                )}
                              </p>
                            )}
                          </div>
                          <div className="mt-3 space-y-2">
                            {thread.responses?.map((resp) => (
                              <div
                                key={resp._id}
                                className="rounded-lg border border-white/50 bg-white p-2"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                                    {resp.responderModel || "Member"}
                                  </p>
                                  <p className="text-xs text-slate-500">
                                    {resp.createdAt
                                      ? dayjs(resp.createdAt).format(
                                          "DD MMM YYYY, hh:mm A"
                                        )
                                      : ""}
                                  </p>
                                </div>
                                <p className="mt-1 text-sm text-slate-800">
                                  {resp.message}
                                </p>
                                {resp.attachments &&
                                  resp.attachments.length > 0 && (
                                    <div className="mt-2 flex flex-wrap gap-2">
                                      {resp.attachments.map((att, aIdx) => (
                                        <a
                                          key={`${resp._id}-att-${aIdx}`}
                                          href={att.url}
                                          target="_blank"
                                          rel="noreferrer"
                                          className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100"
                                        >
                                          <FiFileText />
                                          {att.label || "Attachment"}
                                        </a>
                                      ))}
                                    </div>
                                  )}
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}

                  {threads.length === 0 &&
                    responses.map((resp) => (
                      <div
                        key={resp._id}
                        className="rounded-xl border border-slate-100 bg-slate-50 p-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                            {resp.responderModel || "Member"}
                          </p>
                          <p className="text-xs text-slate-500">
                            {resp.createdAt
                              ? dayjs(resp.createdAt).format(
                                  "DD MMM YYYY, hh:mm A"
                                )
                              : ""}
                          </p>
                        </div>
                        <p className="mt-2 text-sm text-slate-800">
                          {resp.message}
                        </p>
                        {resp.attachments && resp.attachments.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-2">
                            {resp.attachments.map((att, idx) => (
                              <a
                                key={`${resp._id}-att-${idx}`}
                                href={att.url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100"
                              >
                                <FiFileText />
                                {att.label || "Attachment"}
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                  Map Location
                </p>
                <div className="mt-2 text-xs text-slate-500">
                  Check-in / Check-out coordinates if captured.
                </div>
                {mapLocation ? (
                  <div className="space-y-3">
                    <p className="text-sm text-slate-700">
                      {mapLocation.address || "Location captured"}
                    </p>
                    <div className="overflow-hidden rounded-xl border border-slate-100">
                      <iframe
                        className="h-64 w-full"
                        src={`https://www.google.com/maps?q=${mapLocation.lat},${mapLocation.lng}&z=16&output=embed`}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Visit location"
                      />
                    </div>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${mapLocation.lat},${mapLocation.lng}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-700 transition hover:text-indigo-500"
                    >
                      <AiOutlineLink />
                      Open in Maps
                    </a>
                  </div>
                ) : (
                  <p className="mt-2 text-sm text-slate-600">
                    No location data captured for this visit.
                  </p>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </Modal>
  );
};

export default VisitResponseModal;
