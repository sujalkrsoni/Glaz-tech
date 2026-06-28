"use client";

import { toast } from "react-toastify";
import { useEffect, useState } from "react";
import { endpoints } from "@/data/endpoints";
import { Fetch, Post, Put } from "@/hooks/apiUtils";
import DynamicForm from "@/components/common/DynamicForm";
import { chapterFormFields } from "@/components/formTypes/curriculumType";

interface ChapterFormProps {
  data?: any;
  formType: string;
  onClose?: () => void;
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
  title: data?.title || "",
  summary: data?.summary || "",
  subjectId: data?.subjectId || "",
  recommendedDifficulty: data?.recommendedDifficulty || "mixed",
  tags: Array.isArray(data?.tags) ? data.tags.join(", ") : data?.tags || "",
  isActive: data?.isActive ?? true,
});

export default function ChapterForm({
  data,
  onClose,
  formType,
  setPaginate,
  setFilteredData,
}: ChapterFormProps) {
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState<any>(buildInitialData(data));
  const [formFields, setFormFields] = useState(chapterFormFields);

  useEffect(() => {
    setFormData(buildInitialData(data));
  }, [data]);

  useEffect(() => {
    const loadSubjects = async () => {
      try {
        const url = endpoints["Subject"]?.url;
        const response: any = await Fetch(
          url,
          { pagination: false, fields: "_id,name,code" },
          5000,
          true,
          false
        );
        const list = response?.data?.result ?? response?.data;
        if (response?.success && Array.isArray(list)) {
          const options = list.map((item: any) => ({
            label: item._id,
            value: item.name + " (" + item.code + ")",
          }));
          setFormFields((prev) =>
            prev.map((field) =>
              field.name === "subjectId" ? { ...field, options } : field
            )
          );
        }
      } catch (error) {
        console.log("Error fetching subjects:", error);
      }
    };
    loadSubjects();
  }, []);

  const makeApiCall = async (updatedData: any) => {
    try {
      setSubmitting(true);
      const url = endpoints[formType]?.url;
      const payload = {
        ...updatedData,
        tags: parseCommaSeparated(updatedData.tags),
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
      } else toast.error("Failed to save chapter");
    } catch (error) {
      toast.error("Error saving chapter");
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
