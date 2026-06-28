"use client";

import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { endpoints } from "@/data/endpoints";
import { Fetch, Post, Put } from "@/hooks/apiUtils";
import DynamicForm from "@/components/common/DynamicForm";
import { b2bOwnerType } from "@/components/formTypes/b2bOwnerType";
import {
  deepUnflatten,
  populateFormData,
  populateFormFields,
} from "@/hooks/general";

interface B2bOwnerFormProps {
  data?: any;
  onClose?: any;
  formType: string;
  setPaginate?: any;
  setFilteredData?: any;
}

const B2bOwnerForm: React.FC<B2bOwnerFormProps> = (props) => {
  const data = props.data;
  const formType = props.formType;
  const [submitting, setSubmitting] = useState(false);

  const getInitialFormData = (data: any) => {
    const base: any = data?._id ? populateFormData(b2bOwnerType, data) : {};
    if (!base.role) base.role = "owner";
    if (base.documents && typeof base.documents !== "string") {
      base.documents = JSON.stringify(base.documents, null, 2);
    }
    if (
      base["verification.reviewedBy"] &&
      typeof base["verification.reviewedBy"] === "object"
    ) {
      base["verification.reviewedBy"] =
        base["verification.reviewedBy"]?._id ||
        base["verification.reviewedBy"]?.id ||
        "";
    }
    return base;
  };

  const [formData, setFormData] = useState<any>(getInitialFormData(data));

  // Sync state when data prop changes
  useEffect(() => {
    setFormData(getInitialFormData(data));
  }, [data]);

  const formField = data?._id
    ? populateFormFields(b2bOwnerType, formData)
    : b2bOwnerType;

  const readOnlyFields = [
    "verification.submittedAt",
    "verification.reviewedAt",
    "verification.reviewedBy",
    "lastLoginAt",
    "createdAt",
    "updatedAt",
  ];

  const normalizedFields = formField
    .filter((field: any) => data?._id || !readOnlyFields.includes(field.name))
    .map((field: any) => {
      if (field.name !== "password") return field;
      return {
        ...field,
        required: !data?._id,
        placeholder: data?._id
          ? "Leave blank to keep current"
          : field.placeholder,
      };
    });

  const makeApiCall = async (updatedData: any) => {
    try {
      const listUrl = endpoints[formType]?.url;
      if (!listUrl) return toast.error("Missing endpoint configuration");
      const writeUrl = listUrl.split("?")[0];
      setSubmitting(true);

      const sanitizedData = { ...updatedData };
      readOnlyFields.forEach((key) => delete sanitizedData[key]);
      const payload: any = deepUnflatten(sanitizedData);
      payload.role = "owner";
      if (!payload.password) delete payload.password;
      if (typeof payload.documents === "string") {
        const trimmed = payload.documents.trim();
        if (!trimmed) delete payload.documents;
        else {
          try {
            const parsed = JSON.parse(trimmed);
            if (!Array.isArray(parsed))
              return toast.error("Documents must be a JSON array");
            payload.documents = parsed;
          } catch {
            return toast.error("Documents must be valid JSON");
          }
        }
      }

      const response: any = data?._id
        ? await Put(`${writeUrl}/${data?._id}`, payload)
        : await Post(writeUrl, payload);

      if (response.success) {
        toast.success(
          data?._id
            ? "Owner updated successfully!"
            : "Owner created successfully!",
        );
        const resp: any = await Fetch(listUrl, {}, 5000, true, false);
        if (resp?.success) {
          if (Array.isArray(resp?.data?.result)) {
            props?.setFilteredData(resp?.data?.result);
          } else if (resp?.data) {
            props?.setFilteredData(
              Array.isArray(resp.data) ? resp.data : [resp.data],
            );
          }
        }
        if (resp?.success && resp?.data?.pagination)
          props?.setPaginate(resp?.data?.pagination);
        props.onClose?.();
      } else {
        const errorMessage =
          response?.message || response?.error || "Something went wrong!";
        toast.error(errorMessage);
      }
    } catch (error: any) {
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
        fields={normalizedFields}
        formData={formData}
        submitting={submitting}
        onClose={props?.onClose}
        setFormData={setFormData}
        makeApiCall={makeApiCall}
      />
    </div>
  );
};

export default B2bOwnerForm;
