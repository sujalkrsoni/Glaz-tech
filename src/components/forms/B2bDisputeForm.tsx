"use client";

import React, { useState, useEffect } from "react";
import DynamicForm from "@/components/common/DynamicForm";
import { b2bDisputeType } from "@/components/formTypes/b2bDisputeType";
import { Put, Fetch } from "@/hooks/apiUtils";
import { toast } from "react-toastify";
import { populateFormData, populateFormFields } from "@/hooks/general";
import { endpoints } from "@/data/endpoints";

interface B2bDisputeFormProps {
    data: any;
    onClose: () => void;
    setFilteredData: (data: any) => void;
    setPaginate: (pagination: any) => void;
}

const B2bDisputeForm: React.FC<B2bDisputeFormProps> = ({
    data,
    onClose,
    setFilteredData,
    setPaginate,
}) => {
    const [formData, setFormData] = useState<any>({});
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (data && data._id) {
            setFormData(populateFormData(b2bDisputeType, data));
        }
    }, [data]);

    const normalizedFields = populateFormFields(b2bDisputeType, formData);

    const makeApiCall = async (updatedData: any) => {
        setSubmitting(true);
        try {
            const endpoint = endpoints["B2bDisputes"].url;
            const response: any = await Put(
                `${endpoint}/${data._id}`,
                updatedData
            );

            if (response?.success) {
                toast.success("Dispute updated successfully");

                // Refresh list
                const listResponse: any = await Fetch(endpoint, {}, 5000, true, false);
                if (listResponse?.success) {
                    setFilteredData(listResponse.data?.result || listResponse.data);
                    setPaginate(listResponse.data?.pagination);
                }

                onClose();
            } else {
                toast.error(response?.message || "Update failed");
            }
        } catch (error) {
            console.error("Dispute Update Error:", error);
            toast.error("An error occurred during update");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="p-4">
            <h2 className="text-xl font-bold mb-4 text-slate-800">Resolve Dispute</h2>
            <div className="mb-6 bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-2">
                <div className="flex justify-between">
                    <span className="text-xs font-bold text-slate-400 uppercase">Trip ID</span>
                    <span className="text-sm font-semibold text-slate-700">{data?.tripId?._id || data?.tripId}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-xs font-bold text-slate-400 uppercase">Reason</span>
                    <span className="text-sm text-slate-700">{data?.reason}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-xs font-bold text-slate-400 uppercase">Raised By</span>
                    <span className="text-sm text-slate-700">{data?.raisedBy?.name} ({data?.raisedRole})</span>
                </div>
            </div>
            <DynamicForm
                fields={normalizedFields}
                formData={formData}
                setFormData={setFormData}
                submitting={submitting}
                makeApiCall={makeApiCall}
                onClose={onClose}
            />
        </div>
    );
};

export default B2bDisputeForm;
