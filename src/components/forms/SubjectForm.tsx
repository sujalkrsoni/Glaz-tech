"use client";

import { toast } from "react-toastify";
import { useEffect, useState } from "react";
import { endpoints } from "@/data/endpoints";
import { Fetch, Post, Put } from "@/hooks/apiUtils";
import DynamicForm from "@/components/common/DynamicForm";
import { subjectFormFields } from "@/components/formTypes/curriculumType";

interface SubjectFormProps {
  data?: any;
  onClose?: () => void;
  formType: string;
  setPaginate?: (data: any) => void;
  setFilteredData?: (data: any) => void;
}

const buildInitialData = (data?: any) => ({
  name: data?.name || "",
  code: data?.code || "",
  boardId: data?.boardId || "",
  classId: data?.classId || "",
  isActive: data?.isActive ?? true,
  description: data?.description || "",
});

export default function SubjectForm({
  data,
  onClose,
  formType,
  setPaginate,
  setFilteredData,
}: SubjectFormProps) {
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState<any>(buildInitialData(data));
  const [formFields, setFormFields] = useState(subjectFormFields);

  const loadBoards = async () => {
    try {
      const url = endpoints["Board"]?.url;
      const response: any = await Fetch(
        url,
        { pagination: false },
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
            field.name === "boardId" ? { ...field, options } : field
          )
        );
      }
    } catch (error) {
      console.log("Error fetching boards:", error);
    }
  };

  const loadClasses = async (boardId?: string) => {
    try {
      const url = endpoints["Class"]?.url;
      const params: any = { pagination: false };
      if (boardId) params.boardId = boardId;
      const response: any = await Fetch(url, params, 5000, true, false);
      const list = response?.data?.result ?? response?.data;
      if (response?.success && Array.isArray(list)) {
        const options = list.map((item: any) => ({
          label: item._id,
          value: item.name + " (" + item.code + ")",
        }));
        setFormFields((prev) =>
          prev.map((field) =>
            field.name === "classId" ? { ...field, options } : field
          )
        );
      }
    } catch (error) {
      console.log("Error fetching classes:", error);
    }
  };

  useEffect(() => {
    loadBoards();
    loadClasses(data?.boardId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    setFormData(buildInitialData(data));
  }, [data]);

  useEffect(() => {
    if (formData.boardId) loadClasses(formData.boardId);
  }, [formData.boardId]);

  const makeApiCall = async (updatedData: any) => {
    try {
      setSubmitting(true);
      const url = endpoints[formType]?.url;
      const payload = { ...updatedData };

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
      } else toast.error("Failed to save subject");
    } catch (error) {
      toast.error("Error saving subject");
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
