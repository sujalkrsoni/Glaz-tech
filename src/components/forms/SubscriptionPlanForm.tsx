"use client";

import { useState } from "react";
import { toast } from "react-toastify";
import { endpoints } from "@/data/endpoints";
import { Fetch, Post, Put } from "@/hooks/apiUtils";
import DynamicForm from "@/components/common/DynamicForm";
import { b2bSubscriptionPlanType } from "@/components/formTypes/b2bSubscriptionPlanType";
import {
  deepUnflatten,
  populateFormData,
  populateFormFields,
} from "@/hooks/general";

interface SubscriptionPlanFormProps {
  data?: any;
  onClose?: any;
  formType: string;
  setPaginate?: any;
  setFilteredData?: any;
}

const SubscriptionPlanForm: React.FC<SubscriptionPlanFormProps> = (props) => {
  const data = props.data;
  const formType = props.formType;
  const [submitting, setSubmitting] = useState(false);
  const formField = data?._id
    ? populateFormFields(b2bSubscriptionPlanType, data)
    : b2bSubscriptionPlanType;
  const [formData, setFormData] = useState<any>(
    data?._id ? populateFormData(b2bSubscriptionPlanType, data) : {}
  );

  const makeApiCall = async (updatedData: any) => {
    try {
      const url = endpoints[formType]?.url;
      const payload = deepUnflatten(updatedData);
      setSubmitting(true);
      const response: any = data?._id
        ? await Put(`${url}/${data?._id}`, payload)
        : await Post(url, payload);

      if (response.success) {
        toast.success(
          data?._id
            ? "Plan updated successfully!"
            : "Plan created successfully!"
        );
        const resp: any = await Fetch(url, {}, 5000, true, false);
        // Handle single plan response - convert to array if needed
        if (resp?.success) {
          if (Array.isArray(resp?.data?.result)) {
            props?.setFilteredData(resp?.data?.result);
          } else if (resp?.data) {
            // Single plan object - convert to array for table
            props?.setFilteredData([resp.data]);
          }
        }
        if (resp?.success && resp?.data?.pagination)
          props?.setPaginate(resp?.data?.pagination);
        props.onClose?.();
      } else {
        // Show specific error message from API
        const errorMessage =
          response?.message || response?.error || "Something went wrong!";
        toast.error(errorMessage);
      }
    } catch (error: any) {
      console.log("Error: ", error);
      const errorMessage =
        error?.response?.data?.message ||
        error?.message ||
        "Something went wrong!";
      toast.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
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

export default SubscriptionPlanForm;
