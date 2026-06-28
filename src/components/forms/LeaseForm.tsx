"use client";

import { toast } from "react-toastify";
import { useState, useMemo } from "react";
import { endpoints } from "@/data/endpoints";
import { Post, Fetch } from "@/hooks/apiUtils";
import DynamicForm from "@/components/common/DynamicForm";
import { FormField } from "@/hooks/types";

interface LeaseFormProps {
  data?: any;
  onClose?: any;
  formType: any;
  setPaginate?: any;
  setFilteredData?: any;
}

const LeaseForm: React.FC<LeaseFormProps> = (props: any) => {
  const data = props.data;
  const formType = props.formType || "Lease";
  const [submitting, setSubmitting] = useState(false);

  // Simple helper to get name from user object
  const getUserName = (user: any) => {
    if (!user) return "N/A";
    if (user.name) return user.name;
    if (user.firstName || user.lastName) {
      return `${user.firstName || ""} ${user.lastName || ""}`.trim();
    }
    return user.email || "N/A";
  };

  // Extract IDs and display names
  const { propertyName, tenantName, ownerName, unitLabel } = useMemo(() => {
    const property = data?.property || {};
    const tenant = data?.tenant || {};
    const owner = data?.property?.owner || data?.owner || {};
    
    // Extract unitId from various possible sources
    const extractedUnitId = 
      data?.unitId || 
      data?.unit?._id || 
      data?.application?.unitId || 
      "";

    // Extract unit label/name from various possible sources
    const extractedUnitLabel = 
      data?.unit?.label || 
      data?.unit?.name || 
      data?.unit?.unitNumber ||
      (extractedUnitId ? `Unit ${extractedUnitId}` : "N/A");

    return {
      propertyName: property.title || property.name || "N/A",
      tenantName: getUserName(tenant),
      ownerName: getUserName(owner),
      unitLabel: extractedUnitLabel,
    };
  }, [data]);

  // Form data with display names
  const [formData, setFormData] = useState<any>(() => ({
    property: propertyName,
    tenant: tenantName,
    owner: ownerName,
    unitId: unitLabel,
    startDate: data?.startDate || data?.moveInDate || "",
    endDate: data?.endDate || "",
    fileUrl: data?.fileUrl || "",
    version: data?.version || "1.0",
  }));

  // Form fields
  const formFields: FormField[] = [
    {
      type: "text",
      name: "property",
      label: "Property",
      required: true,
      isDisabled: true,
    },
    {
      type: "text",
      name: "tenant",
      label: "Tenant",
      required: true,
      isDisabled: true,
    },
    {
      type: "text",
      name: "owner",
      label: "Owner",
      required: true,
      isDisabled: true,
    },
    {
      type: "text",
      name: "unitId",
      label: "Unit",
      isDisabled: true,
    },
    {
      type: "date",
      name: "startDate",
      label: "Lease Start Date",
      required: true,
    },
    {
      type: "date",
      name: "endDate",
      label: "Lease End Date",
      required: true,
      minDate: "startDate",
    },
    {
      type: "url",
      name: "fileUrl",
      label: "Lease Document URL",
      placeholder: "https://example.com/lease-document.pdf",
    },
    {
      type: "text",
      name: "version",
      label: "Version",
      value: "1.0",
    },
  ];

  const makeApiCall = async (updatedData: any) => {
    try {
      const url = endpoints[formType]?.url || endpoints.Lease.url;

      // Get application ID from data (should be passed when creating lease from application)
      const applicationId = data?.application?._id || data?.application || data?._id;

      if (!applicationId) {
        toast.error("Application ID is required to create a lease");
        return;
      }

      // Send application ID and lease details
      const payload = {
        application: applicationId,
        startDate: updatedData.startDate,
        endDate: updatedData.endDate,
        fileUrl: updatedData.fileUrl,
        version: updatedData.version || "1.0",
      };

      setSubmitting(true);
      const response: any = await Post(url, payload);

      if (response.success) {
        toast.success("Lease created successfully!");
        if (props.setFilteredData) {
          const resp: any = await Fetch(url, {}, 5000, true, false);
          if (resp?.success) props?.setFilteredData(resp?.data?.result);
          if (resp?.success && resp?.data?.pagination)
            props?.setPaginate(resp?.data?.pagination);
        }
        props.onClose?.();
      } else {
        toast.error(response?.message || "Something went wrong!");
      }
    } catch (error: any) {
      console.log("Error: ", error);
      toast.error(error?.message || "Failed to create lease");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-black flex items-center gap-2">
            Create Lease
          </h1>
          <p className="text-gray-500 text-sm flex items-center gap-1 mt-1">
            Create a new lease from the approved application
          </p>
        </div>
      </div>
      <DynamicForm
        fields={formFields}
        returnAs="object"
        formData={formData}
        submitting={submitting}
        onClose={props?.onClose}
        setFormData={setFormData}
        makeApiCall={makeApiCall}
      />
    </div>
  );
};

export default LeaseForm;
