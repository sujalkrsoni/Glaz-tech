import { Patch, Put } from "./apiUtils";
import { endpoints } from "@/data/endpoints";

const coerceBoolean = (value: any): boolean | null => {
  if (typeof value === "boolean") return value;
  if (typeof value === "string") {
    const lower = value.toLowerCase();
    if (["true", "active", "enabled"].includes(lower)) return true;
    if (["false", "inactive", "disabled"].includes(lower)) return false;
  }
  return null;
};

const updateCurriculumStatus = async (key: string, data: any) => {
  const id = data?._id || data?.id;
  const statusValue = Array.isArray(data?.value)
    ? data?.value?.filter(Boolean).pop()
    : data?.value ?? data?.status;
  const isActive = coerceBoolean(statusValue);
  if (!id || isActive === null) return false;

  try {
    const url = endpoints[key]?.url;
    if (!url) return false;
    const response: any = await Put(`${url}/${id}`, { isActive });
    return response?.success ?? false;
  } catch (error) {
    console.log(`Error updating ${key} status:`, error);
    return false;
  }
};

export const functionList: Record<string, (data: any) => Promise<boolean>> = {
  Users: async (data: any) => {
    if (!data?._id) return false;
    try {
      const url = `/api/user/${data._id}`;
      const response: any = await Put(url, { status: data.status });
      return response?.success ?? false;
    } catch (error) {
      console.log("Error updating quotation status:", error);
      return false;
    }
  },

  Coupon: async (data: any) => {
    if (!data?._id) return false;
    try {
      const url = `/api/discount/${data._id}`;
      const response: any = await Put(url, data);
      return response?.success ?? false;
    } catch (error) {
      console.log("Error updating quotation status:", error);
      return false;
    }
  },

  Product: async (data: any) => {
    if (!data?._id) return false;
    try {
      const url = `/api/product/${data._id}`;
      const response: any = await Put(url, data);
      return response?.success ?? false;
    } catch (error) {
      console.log("Error updating quotation status:", error);
      return false;
    }
  },

  Banner: async (data: any) => {
    if (!data?._id) return false;
    try {
      const url = `/api/banner/${data._id}`;
      const response: any = await Put(url, data);
      return response?.success ?? false;
    } catch (error) {
      console.log("Error updating quotation status:", error);
      return false;
    }
  },

  Category: async (data: any) => {
    if (!data?._id) return false;
    try {
      const url = `/api/product-category/${data._id}`;
      const response: any = await Put(url, data);
      return response?.success ?? false;
    } catch (error) {
      console.log("Error updating quotation status:", error);
      return false;
    }
  },

  Board: (data: any) => updateCurriculumStatus("Board", data),
  Class: (data: any) => updateCurriculumStatus("Class", data),
  Subject: (data: any) => updateCurriculumStatus("Subject", data),
  Chapter: (data: any) => updateCurriculumStatus("Chapter", data),

  "Dispatch Record": async (data: any) => {
    const recordId = data?._id || data?.id;
    const rawValue = Array.isArray(data?.value) ? data.value : [data?.value];
    const nextStatus = rawValue.filter(Boolean).pop();
    if (!recordId || !nextStatus) return false;
    try {
      const response: any = await Patch(`/api/dispatch/${recordId}/status`, {
        status: nextStatus,
      });
      return response?.success ?? false;
    } catch (error) {
      console.log("Error updating dispatch status:", error);
      return false;
    }
  },

  "Pending Dispatch": async (data: any) => {
    const recordId = data?._id || data?.id;
    const rawValue = Array.isArray(data?.value) ? data.value : [data?.value];
    const nextStatus = rawValue.filter(Boolean).pop();
    if (!recordId || !nextStatus) return false;
    try {
      const response: any = await Patch(`/api/dispatch/${recordId}/status`, {
        status: nextStatus,
      });
      return response?.success ?? false;
    } catch (error) {
      console.log("Error updating dispatch status:", error);
      return false;
    }
  },
  "Cancelled Dispatch": async (data: any) => {
    const recordId = data?._id || data?.id;
    const rawValue = Array.isArray(data?.value) ? data.value : [data?.value];
    const nextStatus = rawValue.filter(Boolean).pop();
    if (!recordId || !nextStatus) return false;
    try {
      const response: any = await Patch(`/api/dispatch/${recordId}/status`, {
        status: nextStatus,
      });
      return response?.success ?? false;
    } catch (error) {
      console.log("Error updating dispatch status:", error);
      return false;
    }
  },

  PropertyApplication: async (data: any) => {
    const recordId = data?._id || data?.id;
    const rawValue = Array.isArray(data?.value) ? data.value : [data?.value];
    const nextStatus = rawValue.filter(Boolean).pop();
    if (!recordId || !nextStatus) return false;
    try {
      const response: any = await Put(
        `/api/ad-property-applications/${recordId}/status`,
        {
          status: nextStatus,
          adminNotes: data?.adminNotes || "",
        }
      );
      return response?.success ?? false;
    } catch (error) {
      console.log("Error updating property application status:", error);
      return false;
    }
  },
};
