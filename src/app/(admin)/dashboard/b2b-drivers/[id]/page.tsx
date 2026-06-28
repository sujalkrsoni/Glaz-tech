"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Fetch, Put } from "@/hooks/apiUtils";
import { endpoints } from "@/data/endpoints";
import Modal from "@/components/common/Modal";
import Loader from "@/components/common/Loader";
import AuthGuard from "@/components/AuthGuard";
import Wrapper from "@/components/common/Wrapper";
import { toast } from "react-toastify";
import {
    ArrowLeft,
    CheckCircle,
    XCircle,
    FileText,
    User,
    CreditCard,
    MapPin,
    AlertTriangle,
} from "lucide-react";

interface Driver {
    _id: string;
    name: string;
    mobile: string;
    email: string;
    accountStatus: string;
    verification?: {
        status: string;
        level: string;
    };
    driverProfile?: {
        licenseNumber: string;
        experienceYears: number;
        licenseExpiry: string;
        maxSeats: number;
    };
    address?: {
        city: string;
        state: string;
    };
    bankDetails?: {
        bankName: string;
        accountNumber: string;
        ifscCode: string;
        accountHolderName: string;
    };
    documents?: Array<{
        docType: string;
        number: string;
        issuer: string;
        fileUrl: string;
        verified: boolean;
    }>;
}

export default function DriverDetailsPage() {
    const { id } = useParams();
    const router = useRouter();
    const [driver, setDriver] = useState<Driver | null>(null);
    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(false);
    const [confirmModal, setConfirmModal] = useState<{
        isOpen: boolean;
        title: string;
        message: string;
        onConfirm: () => void;
    }>({
        isOpen: false,
        title: "",
        message: "",
        onConfirm: () => { },
    });

    // Safely get endpoint URL
    const endPointUrl = endpoints["B2bDrivers"]?.url?.split("?")[0] || "api/ad-b2b/accounts";

    const fetchDriver = async () => {
        if (!id) return;
        try {
            // Using the base endpoint + ID
            const response: any = await Fetch(
                `${endPointUrl}/${id}`,
                {},
                5000,
                true,
                false
            );
            if (response?.success) {
                // Handle both wrapped and direct responses
                const data = response.data?.result || response.data || {};
                setDriver(data);
            } else {
                toast.error("Failed to fetch driver details");
            }
        } catch (error) {
            console.error(error);
            toast.error("Error loading driver");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDriver();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);

    const handleVerification = async (
        status: "verified" | "rejected",
        notes: string = ""
    ) => {
        setConfirmModal({
            isOpen: true,
            title: status === "verified" ? "Approve Driver" : "Reject Driver",
            message: `Are you sure you want to mark this driver as ${status}? This will update their account status immediately.`,
            onConfirm: async () => {
                setConfirmModal(prev => ({ ...prev, isOpen: false }));
                setProcessing(true);
                try {
                    const response: any = await Put(
                        `api/ad-b2b/accounts/${id}/verification`,
                        { status, notes }
                    );
                    if (response?.success) {
                        toast.success(`Driver marked as ${status}`);
                        fetchDriver(); // Refresh data
                    } else {
                        toast.error(response?.message || "Action failed");
                    }
                } catch (error) {
                    console.error(error);
                    toast.error("Error updating status");
                } finally {
                    setProcessing(false);
                }
            }
        });
    };

    const handleDocumentVerification = async (
        docType: string,
        verified: boolean = true
    ) => {
        setConfirmModal({
            isOpen: true,
            title: verified ? "Verify Document" : "Unverify Document",
            message: `Are you sure you want to ${verified ? 'verify' : 'unverify'} the ${docType.replace(/_/g, " ")}?`,
            onConfirm: async () => {
                setConfirmModal(prev => ({ ...prev, isOpen: false }));
                setProcessing(true);
                try {
                    const response: any = await Put(
                        `api/ad-b2b/accounts/${id}/documents/verify`,
                        { docType, verified }
                    );
                    if (response?.success) {
                        toast.success(`Document ${verified ? 'verified' : 'unverified'} successfully`);
                        fetchDriver();
                    } else {
                        toast.error(response?.message || "Action failed");
                    }
                } catch (error) {
                    console.error(error);
                    toast.error("Error updating document status");
                } finally {
                    setProcessing(false);
                }
            }
        });
    };

    if (loading) return <Loader />;
    if (!driver)
        return (
            <AuthGuard>
                <Wrapper>
                    <div className="flex h-[50vh] flex-col items-center justify-center gap-4 text-slate-500">
                        <AlertTriangle className="h-10 w-10 text-amber-500" />
                        <p className="text-lg font-medium">Driver not found</p>
                        <button
                            onClick={() => router.back()}
                            className="rounded-lg bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-600 hover:bg-indigo-100"
                        >
                            Go Back
                        </button>
                    </div>
                </Wrapper>
            </AuthGuard>
        );

    const StatusBadge = ({ status }: { status: string }) => {
        const styles: Record<string, string> = {
            active: "bg-emerald-100 text-emerald-800 border-emerald-200",
            pending_verification: "bg-amber-100 text-amber-800 border-amber-200",
            suspended: "bg-rose-100 text-rose-800 border-rose-200",
            rejected: "bg-red-100 text-red-800 border-red-200",
            inactive: "bg-slate-100 text-slate-800 border-slate-200",
        };
        const s = status?.toLowerCase() || "inactive";
        return (
            <span
                className={`px-3 py-1 rounded-full text-xs font-semibold border ${styles[s] || styles["inactive"]
                    }`}
            >
                {status?.replace("_", " ").toUpperCase()}
            </span>
        );
    };

    return (
        <AuthGuard>
            <Wrapper>
                <div className="mx-auto max-w-7xl flex flex-col gap-6">
                    {/* Header */}
                    <div className="flex flex-col gap-4 md:flex-row md:items-center bg-white p-4 rounded-3xl shadow-sm border border-slate-100">
                        <button
                            onClick={() => router.back()}
                            className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-50 text-slate-500 hover:bg-slate-100 transition"
                        >
                            <ArrowLeft className="h-5 w-5" />
                        </button>
                        <div className="flex-1">
                            <div className="flex items-center gap-3">
                                <h1 className="text-2xl font-bold text-slate-900">
                                    {driver.name}
                                </h1>
                                <StatusBadge status={driver.accountStatus} />
                            </div>
                            <p className="text-slate-500 text-sm mt-1">
                                Driver ID: <span className="font-mono text-slate-400">{driver._id}</span>
                            </p>
                        </div>

                        {driver.verification?.status === "in_progress" && (
                            <div className="flex gap-2">
                                <button
                                    onClick={() => handleVerification("verified")}
                                    disabled={processing}
                                    className="flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-emerald-200 hover:bg-emerald-700 disabled:opacity-70 transition-all hover:scale-105"
                                >
                                    <CheckCircle className="h-4 w-4" /> Approve Driver
                                </button>
                                <button
                                    onClick={() => handleVerification("rejected")}
                                    disabled={processing}
                                    className="flex items-center gap-2 rounded-xl bg-white border border-rose-200 px-5 py-2.5 text-sm font-semibold text-rose-600 shadow-sm hover:bg-rose-50 disabled:opacity-70 transition-all hover:scale-105"
                                >
                                    <XCircle className="h-4 w-4" /> Reject
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Left Column: Key Info */}
                        <div className="space-y-6">
                            {/* Profile Card */}
                            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
                                <div className="flex flex-col items-center py-4">
                                    <div className="h-24 w-24 rounded-full bg-indigo-50 flex items-center justify-center mb-4 text-indigo-200 text-4xl font-bold">
                                        {driver.name?.charAt(0)}
                                    </div>
                                    <p className="text-lg font-bold text-slate-800">{driver.name}</p>
                                    <p className="text-slate-500 text-sm">{driver.email}</p>
                                    <div className="mt-4 flex w-full flex-col gap-3">
                                        <div className="flex justify-between border-b border-slate-50 py-2">
                                            <span className="text-xs font-semibold uppercase text-slate-400">Mobile</span>
                                            <span className="text-sm font-medium text-slate-700">{driver.mobile}</span>
                                        </div>
                                        <div className="flex justify-between border-b border-slate-50 py-2">
                                            <span className="text-xs font-semibold uppercase text-slate-400">Join Date</span>
                                            <span className="text-sm font-medium text-slate-700">
                                                {/* Simple date fallback */}
                                                {new Date().toLocaleDateString()}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Verification Status Card */}
                            <div className={`rounded-3xl p-6 shadow-sm ring-1 ${driver.verification?.status === 'verified' ? 'bg-emerald-50 ring-emerald-100' : 'bg-white ring-slate-100'
                                }`}>
                                <h3 className={`mb-4 text-sm font-bold uppercase tracking-wider ${driver.verification?.status === 'verified' ? 'text-emerald-700' : 'text-slate-500'
                                    }`}>
                                    Verification Status
                                </h3>
                                <div className="flex items-center gap-3">
                                    {driver.verification?.status === 'verified' ? (
                                        <div className="p-2 bg-emerald-100 rounded-full text-emerald-600"><CheckCircle className="w-6 h-6" /></div>
                                    ) : (
                                        <div className="p-2 bg-slate-100 rounded-full text-slate-500"><AlertTriangle className="w-6 h-6" /></div>
                                    )}
                                    <div>
                                        <p className="font-semibold capitalize text-slate-800">{driver.verification?.status?.replace("_", " ")}</p>
                                        <p className="text-xs opacity-70">Level: {driver.verification?.level}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Middle & Right: Details */}
                        <div className="lg:col-span-2 space-y-6">

                            {/* Driving Profile */}
                            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100 relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
                                    <FileText className="w-40 h-40" />
                                </div>
                                <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                                    <User className="text-indigo-500" /> Driver Profile
                                </h2>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
                                    <div className="group">
                                        <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1 block group-hover:text-indigo-500 transition">
                                            License Number
                                        </label>
                                        <p className="text-base font-semibold text-slate-700 font-mono">
                                            {driver.driverProfile?.licenseNumber || "N/A"}
                                        </p>
                                    </div>
                                    <div className="group">
                                        <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1 block group-hover:text-indigo-500 transition">
                                            Experience
                                        </label>
                                        <p className="text-base font-semibold text-slate-700">
                                            {driver.driverProfile?.experienceYears || 0} Years
                                        </p>
                                    </div>
                                    <div className="group">
                                        <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1 block group-hover:text-indigo-500 transition">
                                            License Expiry
                                        </label>
                                        <p className="text-base font-semibold text-slate-700">
                                            {driver.driverProfile?.licenseExpiry
                                                ? new Date(
                                                    driver.driverProfile.licenseExpiry
                                                ).toLocaleDateString()
                                                : "N/A"}
                                        </p>
                                    </div>
                                    <div className="group">
                                        <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1 block group-hover:text-indigo-500 transition">
                                            City
                                        </label>
                                        <p className="text-base font-semibold text-slate-700 flex items-center gap-1">
                                            <MapPin className="w-4 h-4 text-slate-400" /> {driver.address?.city || "N/A"}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Bank Information */}
                            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
                                <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                                    <CreditCard className="text-purple-500" /> Bank Details
                                </h2>
                                <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <span className="block text-xs text-slate-500 mb-1">Bank Name</span>
                                        <span className="font-medium text-slate-800">{driver.bankDetails?.bankName || "N/A"}</span>
                                    </div>
                                    <div>
                                        <span className="block text-xs text-slate-500 mb-1">Account Number</span>
                                        <span className="font-medium text-slate-800 font-mono tracking-wide">{driver.bankDetails?.accountNumber || "N/A"}</span>
                                    </div>
                                    <div>
                                        <span className="block text-xs text-slate-500 mb-1">IFSC Code</span>
                                        <span className="font-medium text-slate-800">{driver.bankDetails?.ifscCode || "N/A"}</span>
                                    </div>
                                    <div>
                                        <span className="block text-xs text-slate-500 mb-1">Account Holder</span>
                                        <span className="font-medium text-slate-800">{driver.bankDetails?.accountHolderName || "N/A"}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Documents */}
                            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
                                <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                                    <FileText className="text-sky-500" /> Uploaded Documents
                                </h2>

                                {driver.documents && driver.documents.length > 0 ? (
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
                                        {driver.documents.map((doc, idx) => (
                                            <div
                                                key={idx}
                                                className="group relative flex flex-col gap-3 rounded-2xl border border-slate-200 p-4 transition-all hover:shadow-md hover:border-sky-200 bg-slate-50/50 hover:bg-white"
                                            >
                                                <div className="flex items-center justify-between">
                                                    <span className="font-bold text-sm uppercase tracking-wide text-slate-600">
                                                        {doc.docType?.replace(/_/g, " ")}
                                                    </span>
                                                    {doc.verified ? (
                                                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-700">VERIFIED</span>
                                                    ) : (
                                                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-700">PENDING</span>
                                                    )}
                                                </div>

                                                <div className="space-y-1">
                                                    {doc.number && <p className="text-xs text-slate-500">ID: <span className="font-mono text-slate-700">{doc.number}</span></p>}
                                                    {doc.issuer && <p className="text-xs text-slate-500">Issuer: {doc.issuer}</p>}
                                                </div>

                                                <div className="mt-auto flex gap-2">
                                                    {doc.fileUrl ? (
                                                        <a
                                                            href={doc.fileUrl}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="flex-1 inline-flex items-center justify-center rounded-lg bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-600 transition hover:bg-sky-100 group-hover:bg-sky-600 group-hover:text-white"
                                                        >
                                                            View
                                                        </a>
                                                    ) : (
                                                        <span className="text-xs text-slate-400 italic">No file</span>
                                                    )}

                                                    {!doc.verified && (
                                                        <button
                                                            onClick={() => handleDocumentVerification(doc.docType, true)}
                                                            disabled={processing}
                                                            className="flex-1 inline-flex items-center justify-center rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-600 transition hover:bg-emerald-600 hover:text-white disabled:opacity-50"
                                                        >
                                                            Verify
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50 py-12">
                                        <FileText className="h-8 w-8 text-slate-300 mb-2" />
                                        <p className="text-sm font-medium text-slate-400">No documents found</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </Wrapper>

            {/* Verification Confirmation Modal */}
            <Modal
                isVisible={confirmModal.isOpen}
                onClose={() => setConfirmModal(prev => ({ ...prev, isOpen: false }))}
                width="max-w-md"
            >
                <div className="flex flex-col items-center p-4 text-center">
                    <div className={`mb-4 flex h-16 w-16 items-center justify-center rounded-full ${confirmModal.title.includes("Approve") || confirmModal.title.includes("Verify") ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                        <AlertTriangle className="h-8 w-8" />
                    </div>
                    <h3 className="mb-2 text-xl font-bold text-slate-900">{confirmModal.title}</h3>
                    <p className="mb-6 text-sm text-slate-500">{confirmModal.message}</p>

                    <div className="flex w-full gap-3">
                        <button
                            onClick={() => setConfirmModal(prev => ({ ...prev, isOpen: false }))}
                            className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={confirmModal.onConfirm}
                            disabled={processing}
                            className={`flex-1 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition disabled:opacity-70 ${confirmModal.title.includes("Approve") || confirmModal.title.includes("Verify") ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-100' : 'bg-rose-600 hover:bg-rose-700 shadow-rose-100'}`}
                        >
                            Confirm
                        </button>
                    </div>
                </div>
            </Modal>
        </AuthGuard>
    );
}
