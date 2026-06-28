"use client";

import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Fetch, Put } from "@/hooks/apiUtils";
import { endpoints } from "@/data/endpoints";
import DynamicForm from "@/components/common/DynamicForm";
import { b2bPayoutRequestType } from "@/components/formTypes/b2bPayoutRequestType";
import { populateFormData, populateFormFields } from "@/hooks/general";

interface B2bPayoutRequestFormProps {
  data?: any;
  onClose?: any;
  formType: string;
  setPaginate?: any;
  setFilteredData?: any;
  fetchFilteredData?: (filterParams?: any) => Promise<void>;
}

const B2bPayoutRequestForm: React.FC<B2bPayoutRequestFormProps> = (props) => {
  const data = props.data;
  const formType = props.formType;
  const [submitting, setSubmitting] = useState(false);

  const formField = data?._id
    ? populateFormFields(b2bPayoutRequestType, data)
    : b2bPayoutRequestType;
  const [formData, setFormData] = useState<any>(
    data?._id ? populateFormData(b2bPayoutRequestType, data) : {}
  );

  useEffect(() => {
    if (data?._id) {
      setFormData(populateFormData(b2bPayoutRequestType, data));
    }
  }, [data]);

  const makeApiCall = async (updatedData: any) => {
    try {
      if (!data?._id) {
        return toast.error("Payout request ID is missing");
      }

      const url = endpoints[formType]?.url;
      if (!url) return toast.error("Missing endpoint configuration");

      if (!updatedData.status) {
        return toast.error("Status is required");
      }

      setSubmitting(true);
      const response: any = await Put(`${url}/${data._id}`, {
        status: updatedData.status,
        payoutReference: updatedData.payoutReference || "",
        notes: updatedData.notes || "",
      });

      if (response?.success) {
        toast.success("Payout request updated");
      } else {
        toast.error(response?.message || "Failed to update payout request");
      }

      if (props.fetchFilteredData) {
        await props.fetchFilteredData({});
      } else {
        const resp: any = await Fetch(url, {}, 5000, true, false);
        if (resp?.success) {
          if (Array.isArray(resp?.data?.result)) {
            props?.setFilteredData?.(resp?.data?.result);
          } else if (resp?.data) {
            props?.setFilteredData?.(
              Array.isArray(resp.data) ? resp.data : [resp.data]
            );
          }
        }
        if (resp?.success && resp?.data?.pagination) {
          props?.setPaginate?.(resp?.data?.pagination);
        }
      }

      props.onClose?.();
    } catch (error: any) {
      toast.error(error?.message || "Failed to update payout request");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-black">
          Update Payout Request
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Review and update payout status, references, and notes.
        </p>
      </div>
      <DynamicForm
        returnAs="object"
        fields={formField}
        formData={formData}
        submitting={submitting}
        onClose={props?.onClose}
        setFormData={setFormData}
        makeApiCall={makeApiCall}
      />
    </div>
  );
};

export default B2bPayoutRequestForm;
