"use client";

import { toast } from "react-toastify";
import { endpoints } from "@/data/endpoints";
import DynamicForm from "../common/DynamicForm";
import { userType } from "../formTypes/accessType";
import { Fetch, Post, Put } from "@/hooks/apiUtils";
import { useEffect, useMemo, useState, useCallback } from "react";
import { populateFormData, populateFormFields } from "@/hooks/general";
import { FormField } from "@/hooks/types";

interface UserformProps {
  data?: any;
  onClose?: any;
  formType: any;
  setPaginate?: any;
  setFilteredData?: any;
}

const Userform: React.FC<UserformProps> = (props: any) => {
  const data = props.data;
  const formType = props.formType;

  const [submitting, setSubmitting] = useState(false);

  const defaultRole =
    formType === "Tenant"
      ? "Tenant"
      : formType === "PropertyOwner"
      ? "PropertyOwner"
      : undefined;

  // Normalize backend field names to form field names
  const normalizedData = useMemo(() => {
    if (!data?._id) return data;
    const address = data.addresses?.[0] || {};
    
    // Parse notification if it's a string (from backend)
    let notification = data.notification;
    if (typeof notification === "string") {
      try {
        notification = JSON.parse(notification);
      } catch {
        notification = {};
      }
    }
    
    return {
      ...data,
      ...(data.panCardUrl && !data.panDocument && { panDocument: data.panCardUrl }),
      ...(data.aadhaarCardUrl && !data.aadhaarDocument && { aadhaarDocument: data.aadhaarCardUrl }),
      // Use notification as-is from backend (parsed if string)
      notification: notification || data.notification,
      // Map address fields
      addressLine1: address.street || "",
      addressLine2: "",
      city: address.city || "",
      state: address.state || "",
      country: address.country || "",
      postalCode: address.postalCode || "",
      countryId: address.countryId?._id || address.countryId || "",
      stateId: address.stateId?._id || address.stateId || "",
      cityId: address.cityId?._id || address.cityId || "",
    };
  }, [data]);

  const [formData, setFormData] = useState<any>(() =>
    normalizedData?._id
      ? populateFormData(userType, normalizedData)
      : {
          ...(defaultRole ? { role: defaultRole } : {}),
          ...(formType === "PropertyOwner" ? { ownerType: "individual" } : {}),
        }
  );

  const [formFields, setFormFields] = useState<FormField[]>(userType);

  const updateFieldOptions = useCallback((fieldName: string, options: { value: string; label: string }[]) => {
    setFormFields((prev) =>
      prev.map((field) =>
        field.name === fieldName ? { ...field, options } : field
      )
    );
  }, []);

  const clearChildFields = useCallback((fields: string[]) => {
    setFormData((prev: any) => {
      const updated = { ...prev };
      fields.forEach((key) => {
        updated[key] = "";
      });
      return updated;
    });
  }, []);

  const fetchCountries = useCallback(async () => {
    try {
      const response: any = await Fetch(
        "/api/location/country",
        { pagination: false },
        5000,
        true,
        false
      );
      const countryData = Array.isArray(response?.data)
        ? response.data
        : response?.data?.result || [];
      const options = countryData.map((item: any) => ({
        label: item.name,
        value: item._id,
      }));
      updateFieldOptions("countryId", options);
    } catch (error) {
      console.log("Failed to load countries", error);
    }
  }, [updateFieldOptions]);

  const fetchStates = useCallback(
    async (countryId: string) => {
      if (!countryId) {
        updateFieldOptions("stateId", []);
        clearChildFields(["stateId", "cityId"]);
        return;
      }
      try {
        const response: any = await Fetch(
          "/api/location/state",
          { pagination: false, countryId },
          5000,
          true,
          false
        );
        const stateData = Array.isArray(response?.data)
          ? response.data
          : response?.data?.result || [];
        const options = stateData.map((item: any) => ({
          label: item.name,
          value: item._id,
        }));
        updateFieldOptions("stateId", options);
      } catch (error) {
        console.log("Failed to load states", error);
        updateFieldOptions("stateId", []);
      }
    },
    [updateFieldOptions, clearChildFields]
  );

  const fetchCities = useCallback(
    async (stateId: string) => {
      if (!stateId) {
        updateFieldOptions("cityId", []);
        clearChildFields(["cityId"]);
        return;
      }
      try {
        const response: any = await Fetch(
          "/api/location/city",
          { pagination: false, stateId },
          5000,
          true,
          false
        );
        const cityData = Array.isArray(response?.data)
          ? response.data
          : response?.data?.result || [];
        const options = cityData.map((item: any) => ({
          label: item.name,
          value: item._id,
        }));
        updateFieldOptions("cityId", options);
      } catch (error) {
        console.log("Failed to load cities", error);
        updateFieldOptions("cityId", []);
      }
    },
    [updateFieldOptions, clearChildFields]
  );

  useEffect(() => {
    if (normalizedData?._id) setFormData(populateFormData(userType, normalizedData));
  }, [normalizedData]);

  useEffect(() => {
    fetchCountries();
  }, [fetchCountries]);

  useEffect(() => {
    if (normalizedData?._id && formData.countryId) {
      fetchStates(formData.countryId);
      if (formData.stateId) {
        fetchCities(formData.stateId);
      }
    }
  }, [normalizedData?._id, formData.countryId, formData.stateId, fetchStates, fetchCities]);

  useEffect(() => {
    if (formData.countryId) {
      fetchStates(formData.countryId);
    } else {
      updateFieldOptions("stateId", []);
      clearChildFields(["stateId", "cityId"]);
    }
  }, [formData.countryId, fetchStates, updateFieldOptions, clearChildFields]);

  useEffect(() => {
    if (formData.stateId) {
      fetchCities(formData.stateId);
    } else {
      updateFieldOptions("cityId", []);
      clearChildFields(["cityId"]);
    }
  }, [formData.stateId, fetchCities, updateFieldOptions, clearChildFields]);

  const preferenceFields = useMemo(() => {
    return normalizedData?._id ? populateFormFields(formFields, normalizedData) : formFields;
  }, [normalizedData, formFields]);

  const appendValue = (fd: FormData, key: string, value: any) => {
    // Allow empty string to pass through for deletion
    if (value === "") {
      fd.append(key, "");
      return;
    }
    if (value === undefined || value === null) return;
    if (value instanceof File) {
      fd.append(key, value);
      return;
    }
    if (Array.isArray(value)) {
      value.forEach((v) => {
        if (v instanceof File) fd.append(key, v);
        else fd.append(key, v);
      });
      return;
    }
    if (typeof value === "object") {
      fd.append(key, JSON.stringify(value));
      return;
    }
    fd.append(key, value);
  };

  const makeApiCall = async (updatedData: any) => {
    try {
      const baseEndpoint = endpoints[formType];
      const url = baseEndpoint?.url;
      const writeUrl = baseEndpoint?.writeUrl || url;
      const workingData = { ...updatedData };
      
      // Map form field names to backend expected names
      // REPLACE ALL APPROACH: Send all current images (or empty if removed)
      // Backend will delete all old images and upload all new ones
      
      if (workingData.avatar instanceof File) {
        workingData.profilePicture = workingData.avatar;
      } else if (workingData.avatar === null) {
        // Image was removed - send empty (backend will delete old and save empty)
        workingData.profilePicture = "";
      } else if (workingData.avatar) {
        // Existing URL - send as is (backend will delete old and save this)
        workingData.profilePicture = workingData.avatar;
      }
      
      if (workingData.panDocument instanceof File) {
        workingData.panCardUrl = workingData.panDocument;
        delete workingData.panDocument;
      } else if (workingData.panDocument === null) {
        // Document was removed - send empty
        workingData.panCardUrl = "";
        delete workingData.panDocument;
      } else if (workingData.panDocument) {
        // Existing URL - send as is
        workingData.panCardUrl = workingData.panDocument;
        delete workingData.panDocument;
      }
      
      if (workingData.aadhaarDocument instanceof File) {
        workingData.aadhaarCardUrl = workingData.aadhaarDocument;
        delete workingData.aadhaarDocument;
      } else if (workingData.aadhaarDocument === null) {
        // Document was removed - send empty
        workingData.aadhaarCardUrl = "";
        delete workingData.aadhaarDocument;
      } else if (workingData.aadhaarDocument) {
        // Existing URL - send as is
        workingData.aadhaarCardUrl = workingData.aadhaarDocument;
        delete workingData.aadhaarDocument;
      }
      
      // Check if there are any file fields
      const hasFiles = [workingData.avatar, workingData.profilePicture, workingData.panCardUrl, workingData.aadhaarCardUrl]
        .some(value => value instanceof File);
      
      // Convert dot-notation fields to nested objects (e.g., "notification.sms" -> "notification: { sms: true }")
      const nestedFields: Record<string, any> = {};
      const flatFields: Record<string, any> = {};
      
      Object.keys(workingData).forEach((key) => {
        if (key.includes(".")) {
          const parts = key.split(".");
          const rootKey = parts[0];
          const nestedKey = parts.slice(1).join(".");
          
          if (!nestedFields[rootKey]) {
            nestedFields[rootKey] = {};
          }
          nestedFields[rootKey][nestedKey] = workingData[key];
        } else {
          flatFields[key] = workingData[key];
        }
      });
      
      // Merge nested fields back into the payload
      const mergedData = { ...flatFields, ...nestedFields };
      
      if (!mergedData.role && defaultRole) mergedData.role = defaultRole;
      if (mergedData.role === "PropertyOwner" && !mergedData.ownerType) {
        mergedData.ownerType = "individual";
      }

      // Build address object with IDs
      const address: any = {};
      if (mergedData.addressLine1) address.street = mergedData.addressLine1;
      if (mergedData.addressLine2) address.line2 = mergedData.addressLine2;
      if (mergedData.postalCode) address.postalCode = mergedData.postalCode;
      if (mergedData.countryId) address.countryId = mergedData.countryId;
      if (mergedData.stateId) address.stateId = mergedData.stateId;
      if (mergedData.cityId) address.cityId = mergedData.cityId;

      // Remove address fields from mergedData
      delete mergedData.addressLine1;
      delete mergedData.addressLine2;
      delete mergedData.postalCode;
      delete mergedData.countryId;
      delete mergedData.stateId;
      delete mergedData.cityId;

      // Build FormData if files are present, otherwise use regular object
      let payload: FormData | Record<string, any>;
      
      if (hasFiles || Object.keys(address).length > 0) {
        payload = new FormData();
        Object.keys(mergedData).forEach((key) => {
          appendValue(payload as FormData, key, mergedData[key]);
        });
        if (Object.keys(address).length > 0) {
          appendValue(payload as FormData, "address", address);
        }
      } else {
        payload = mergedData;
      }

      setSubmitting(true);
      const response: any = data?._id
        ? await Put(`${writeUrl}/${data?._id}`, payload)
        : await Post(writeUrl, payload);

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
        formData={formData}
        submitting={submitting}
        onClose={props?.onClose}
        fields={preferenceFields}
        setFormData={setFormData}
        makeApiCall={makeApiCall}
      />
    </div>
  );
};

export default Userform;
