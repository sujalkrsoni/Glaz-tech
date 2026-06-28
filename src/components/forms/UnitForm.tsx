"use client";

import { useState, useEffect, useCallback } from "react";
import { toast } from "react-toastify";
import { endpoints } from "@/data/endpoints";
import { Fetch, Post, Put } from "@/hooks/apiUtils";
import DynamicForm from "@/components/common/DynamicForm";
import { unitType } from "@/components/formTypes/accessType";
import { populateFormData, populateFormFields } from "@/hooks/general";

interface UnitFormProps {
  data?: any;
  onClose?: any;
  formType: any;
  setPaginate?: any;
  setFilteredData?: any;
}

const UnitForm: React.FC<UnitFormProps> = (props: any) => {
  const data = props.data;
  const formType = props.formType;
  const [submitting, setSubmitting] = useState(false);
  const [formFields, setFormFields] = useState<any[]>(unitType);
  
  // Initialize form data - handle propertyId from nested property object
  const initialFormData = data?._id 
    ? {
        ...populateFormData(unitType, data),
        propertyId: data?.propertyId?._id || data?.property?._id || data?.propertyId || data?.property || "",
      }
    : {};
  
  const [formData, setFormData] = useState<any>(initialFormData);

  const loadProperties = useCallback(async () => {
    try {
      const resp: any = await Fetch(
        endpoints.Property.url,
        { pagination: false },
        6000,
        true,
        false
      );
      const list = resp?.data?.result ?? resp?.data ?? [];
      if (Array.isArray(list)) {
        const propertyOptions = list.map((p: any) => ({
          value: p._id,
          label: p.title || p.name || p._id,
        }));
        setFormFields((prev) =>
          prev.map((field) =>
            field.name === "propertyId"
              ? { ...field, options: propertyOptions }
              : field
          )
        );
      }
    } catch (err) {
      console.error("Failed to load properties", err);
    }
  }, []);

  const loadAmenities = useCallback(async () => {
    try {
      const resp: any = await Fetch(
        endpoints.Amenity.url,
        { pagination: false },
        6000,
        true,
        false
      );
      const list = resp?.data?.result ?? resp?.data ?? [];
      if (Array.isArray(list)) {
        const amenityOptions = list.map((a: any) => ({
          value: a._id,
          label: a.name || a._id,
        }));
        setFormFields((prev) =>
          prev.map((field) =>
            field.name === "amenities"
              ? { ...field, options: amenityOptions }
              : field
          )
        );
      }
    } catch (err) {
      console.error("Failed to load amenities", err);
    }
  }, []);

  useEffect(() => {
    loadProperties();
    loadAmenities();
  }, [loadProperties, loadAmenities]);

  const formField = data?._id
    ? populateFormFields(formFields, data)
    : formFields;

  const makeApiCall = async (updatedData: any) => {
    try {
      const url = endpoints[formType]?.url;

      const payload =
        updatedData instanceof FormData
          ? updatedData
          : (() => {
              const fd = new FormData();
              Object.entries(updatedData).forEach(([key, val]: any) => {
                if (val === undefined || val === null || val === "") return;
                if (val instanceof File || val instanceof Blob)
                  fd.append(key, val);
                else if (Array.isArray(val)) {
                  val.forEach((v) => {
                    if (v instanceof File || v instanceof Blob) {
                      fd.append(key, v);
                    } else {
                      fd.append(key, v);
                    }
                  });
                } else fd.append(key, val as any);
              });
              return fd;
            })();

      setSubmitting(true);
      const response: any = data?._id
        ? await Put(`${url}/${data?._id}`, payload)
        : await Post(url, payload);

      if (response.success) {
        toast.success(data?._id ? "Unit updated successfully!" : "Unit created successfully!");
        const resp: any = await Fetch(url, {}, 5000, true, false);
        if (resp?.success) props?.setFilteredData(resp?.data?.result);
        if (resp?.success && resp?.data?.pagination)
          props?.setPaginate(resp?.data?.pagination);
        props.onClose?.();
      } else return toast.error(response?.message || "Something went wrong!");
    } catch (error: any) {
      console.log("Error: ", error);
      toast.error(error?.message || "Failed to save unit");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-black flex items-center gap-2">
            {props?.formType || "Dynamic Form"}
          </h1>
          <p className="text-gray-500 text-sm flex items-center gap-1">
            Please fill out all required fields before submitting.
          </p>
        </div>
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

export default UnitForm;
