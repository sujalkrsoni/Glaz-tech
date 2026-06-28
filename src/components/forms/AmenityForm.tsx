"use client";

import { useState } from "react";
import { toast } from "react-toastify";
import { endpoints } from "@/data/endpoints";
import { Fetch, Post, Put } from "@/hooks/apiUtils";
import DynamicForm from "@/components/common/DynamicForm";
import { amenityType } from "@/components/formTypes/accessType";
import { populateFormData, populateFormFields } from "@/hooks/general";

interface AmenityFormProps {
  data?: any;
  onClose?: any;
  formType: string;
  setPaginate?: any;
  setFilteredData?: any;
}

const AmenityForm: React.FC<AmenityFormProps> = (props) => {
  const data = props.data;
  const formType = props.formType;
  const [submitting, setSubmitting] = useState(false);
  const formField = data?._id
    ? populateFormFields(amenityType, data)
    : amenityType;
  const [formData, setFormData] = useState<any>(
    data?._id ? populateFormData(amenityType, data) : {}
  );

  const makeApiCall = async (updatedData: any) => {
    try {
      const payload =
        updatedData instanceof FormData
          ? updatedData
          : (() => {
              const fd = new FormData();
              Object.entries(updatedData).forEach(([key, val]: any) => {
                if (val === undefined || val === null || val === "") return;
                if (val instanceof File || val instanceof Blob)
                  fd.append(key, val);
                else fd.append(key, val as any);
              });
              return fd;
            })();

      const url = endpoints[formType]?.url;
      setSubmitting(true);
      const response: any = data?._id
        ? await Put(`${url}/${data?._id}`, payload)
        : await Post(url, payload);

      if (response.success) {
        const resp: any = await Fetch(url, {}, 5000, true, false);
        if (resp?.success) props?.setFilteredData(resp?.data?.result);
        if (resp?.success && resp?.data?.pagination)
          props?.setPaginate(resp?.data?.pagination);
        props.onClose?.();
      } else return toast.error("Something went wrong!");
    } catch (error) {
      console.log("Error: ", error);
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

export default AmenityForm;
