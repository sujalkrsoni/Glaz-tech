"use client";

import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { Put } from "@/hooks/apiUtils";
import DynamicForm from "@/components/common/DynamicForm";
import { endpoints } from "@/data/endpoints";
import { Fetch } from "@/hooks/apiUtils";
import { FormField } from "@/hooks/types";

interface PropertyApplicationStatusFormProps {
  data?: any;
  onClose?: any;
  formType: string;
  setPaginate?: any;
  setFilteredData?: any;
  fetchFilteredData?: (filterParams?: any) => Promise<void>;
}

const statusFields: FormField[] = [
  {
    type: "select",
    name: "status",
    required: true,
    label: "Status",
    placeholder: "Select status",
    options: [
      { value: "applied", label: "Applied" },
      { value: "screening", label: "Screening" },
      { value: "approved", label: "Approved" },
      { value: "rejected", label: "Rejected" },
      { value: "withdrawn", label: "Withdrawn" },
    ],
  },
  {
    type: "textarea",
    name: "adminNotes",
    required: false,
    label: "Admin Notes",
    placeholder: "Enter admin notes (optional)",
    rows: 4,
  },
];

const PropertyApplicationStatusForm: React.FC<PropertyApplicationStatusFormProps> = (
  props
) => {
  const data = props.data;
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState<any>({
    status: data?.status || "",
    adminNotes: data?.adminNotes || "",
  });

  // Update formData when data prop changes
  useEffect(() => {
    if (data) {
      setFormData({
        status: data?.status || "",
        adminNotes: data?.adminNotes || "",
      });
    }
  }, [data]);

  const makeApiCall = async (updatedData: any) => {
    try {
      if (!data?._id) {
        return toast.error("Application ID is missing");
      }

      if (!updatedData.status) {
        return toast.error("Status is required");
      }

      setSubmitting(true);
      const url = `${endpoints.PropertyApplication.url}/${data._id}/status`;
      const response: any = await Put(url, {
        status: updatedData.status,
        adminNotes: updatedData.adminNotes || "",
      });

      if (response.success) {
        toast.success("Application status updated successfully");
        // Call afterSubmit callback if provided
        if (data?.afterSubmit) {
          await data.afterSubmit();
        }
        // Refresh the data
        if (props.fetchFilteredData) {
          await props.fetchFilteredData({});
        } else {
          const resp: any = await Fetch(
            endpoints.PropertyApplication.url,
            {},
            5000,
            true,
            false
          );
          if (resp?.success) props?.setFilteredData?.(resp?.data?.result);
          if (resp?.success && resp?.data?.pagination)
            props?.setPaginate?.(resp?.data?.pagination);
        }
        props.onClose?.();
      } else {
        toast.error(response?.message || "Failed to update status");
      }
    } catch (error: any) {
      console.log("Error updating status:", error);
      toast.error(error?.message || "Failed to update application status");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-black flex items-center gap-2">
            Update Application Status
          </h1>
          <p className="text-gray-500 text-sm flex items-center gap-1 mt-1">
            Update the status and add notes for this property application
          </p>
        </div>
      </div>
      <DynamicForm
        returnAs="object"
        fields={statusFields}
        formData={formData}
        submitting={submitting}
        onClose={props?.onClose}
        setFormData={setFormData}
        makeApiCall={makeApiCall}
      />
    </div>
  );
};

export default PropertyApplicationStatusForm;

