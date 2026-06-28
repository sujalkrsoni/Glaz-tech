"use client";

import { toast } from "react-toastify";
import { useEffect, useState } from "react";
import { endpoints } from "@/data/endpoints";
import { Fetch, Post, Put } from "@/hooks/apiUtils";
import DynamicForm from "@/components/common/DynamicForm";
import { boardFormFields } from "@/components/formTypes/curriculumType";

interface BoardFormProps {
  data?: any;
  onClose?: () => void;
  formType: string;
  setPaginate?: (data: any) => void;
  setFilteredData?: (data: any) => void;
}

const parseCommaSeparated = (value: any) => {
  if (Array.isArray(value)) return value;
  if (!value || typeof value !== "string") return [];
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
};

const buildInitialData = (data?: any) => ({
  name: data?.name || "",
  code: data?.code || "",
  description: data?.description || "",
  mediums: Array.isArray(data?.mediums)
    ? data.mediums.join(", ")
    : data?.mediums || "",
  isActive: data?.isActive ?? true,
});

export default function BoardForm({
  data,
  onClose,
  formType,
  setPaginate,
  setFilteredData,
}: BoardFormProps) {
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState<any>(buildInitialData(data));

  useEffect(() => {
    setFormData(buildInitialData(data));
  }, [data]);

  const makeApiCall = async (updatedData: any) => {
    try {
      setSubmitting(true);
      const url = endpoints[formType]?.url;
      const payload = {
        ...updatedData,
        mediums: parseCommaSeparated(updatedData.mediums),
      };

      const resp: any = data?._id
        ? await Put(`${url}/${data?._id}`, payload)
        : await Post(url, payload);

      if (resp?.success) {
        const response: any = await Fetch(url, {}, 5000, true, false);
        if (response?.success) {
          setFilteredData?.(response?.data?.result);
          setPaginate?.(response?.data?.pagination);
        }
        onClose?.();
      } else toast.error("Failed to save board");
    } catch (error) {
      toast.error("Error saving board");
      console.log(error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DynamicForm
      onClose={onClose}
      formData={formData}
      submitting={submitting}
      fields={boardFormFields}
      setFormData={setFormData}
      makeApiCall={makeApiCall}
    />
  );
}
