"use client";

import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { endpoints } from "@/data/endpoints";
import { Fetch, Post, Put } from "@/hooks/apiUtils";
import DynamicForm from "@/components/common/DynamicForm";
import { classFormFields } from "@/components/formTypes/curriculumType";

interface ClassFormProps {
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
  boardId: data?.boardId || "",
  stream: data?.stream || "",
  mediums: Array.isArray(data?.mediums)
    ? data.mediums.join(", ")
    : data?.mediums || "",
  isActive: data?.isActive ?? true,
});

export default function ClassForm({
  data,
  onClose,
  formType,
  setPaginate,
  setFilteredData,
}: ClassFormProps) {
  const [submitting, setSubmitting] = useState(false);
  const [formFields, setFormFields] = useState(classFormFields);
  const [formData, setFormData] = useState<any>(buildInitialData(data));

  useEffect(() => {
    const fetchBoards = async () => {
      try {
        const url = endpoints["Board"]?.url;
        const response: any = await Fetch(
          url,
          { pagination: false },
          5000,
          true,
          false
        );
        if (response?.success && Array.isArray(response?.data)) {
          const options = response.data.map((item: any) => ({
            label: item._id,
            value: item.name + " (" + item.code + ")",
          }));
          setFormFields((prev) =>
            prev.map((field) =>
              field.name === "boardId" ? { ...field, options } : field
            )
          );
        }
      } catch (error) {
        console.log("Error fetching boards:", error);
      }
    };

    fetchBoards();
  }, []);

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
      } else toast.error("Failed to save class");
    } catch (error) {
      toast.error("Error saving class");
      console.log(error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DynamicForm
      fields={formFields}
      formData={formData}
      submitting={submitting}
      onClose={onClose}
      setFormData={setFormData}
      makeApiCall={makeApiCall}
    />
  );
}
