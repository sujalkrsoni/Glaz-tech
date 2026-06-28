"use client";

import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { endpoints } from "@/data/endpoints";
import { Fetch, Post, Put } from "@/hooks/apiUtils";
import DynamicForm from "@/components/common/DynamicForm";
import { agentType } from "@/components/forms/formType";
import {
  populateFormData,
  populateFormFields,
} from "@/hooks/general";

interface SupportAgentFormProps {
  data?: any;
  onClose?: any;
  formType: string;
  setPaginate?: any;
  setFilteredData?: any;
}

const disabled = ["email"];
const removed = ["password"];

const SupportAgentForm: React.FC<SupportAgentFormProps> = (props) => {
  const data = props.data;
  const formType = props.formType;
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formField, setFormFields] = useState(
    data?._id
      ? populateFormFields(agentType, data, disabled, removed)
      : agentType
  );
  const [formData, setFormData] = useState<any>(
    data?._id ? populateFormData(agentType, data) : {}
  );

  useEffect(() => {
    const fetchRoles = async () => {
      try {
        setLoading(true);
        const url = "/api/role";
        const params = { pagination: false };
        const response: any = await Fetch(url, params, 5000, true, false);
        if (response.success && response?.data?.length > 0) {
          // Format roles correctly: label should be name, value should be _id
          const selectData = response.data.map((role: any) => ({
            label: role?.name || role?.title || role?._id,
            value: role?._id,
          }));
          const updatedFormField = formField.map((obj: any) => {
            if (obj.name === "role") return { ...obj, options: selectData };
            return obj;
          });
          setFormFields(updatedFormField);
        }
      } catch (error) {
        console.log("Error fetching roles:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchRoles();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const makeApiCall = async (updatedData: any) => {
    try {
      // Validate password for new agents
      if (!data?._id && !updatedData?.password) {
        return toast.warn("Please add password");
      }

      // Convert to FormData if needed (for file uploads)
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
                  // Handle arrays (like skills)
                  val.forEach((item) => {
                    fd.append(key, item);
                  });
                } else fd.append(key, val as any);
              });
              return fd;
            })();

      const baseUrl = endpoints[formType]?.url; // This is "api/support/agents"
      setSubmitting(true);
      const response: any = data?._id
        ? await Put(
            `${baseUrl.replace("/agents", "")}/update-agent/${data._id}`,
            payload
          )
        : await Post(baseUrl, payload);

      if (response.success) {
        const resp: any = await Fetch(baseUrl, {}, 5000, true, false);
        if (resp?.success) props?.setFilteredData(resp?.data?.result);
        if (resp?.success && resp?.data?.pagination)
          props?.setPaginate(resp?.data?.pagination);
        toast.success(
          data?._id
            ? "Agent updated successfully"
            : "Agent created successfully"
        );
        props.onClose?.();
      } else {
        toast.error(response.message || "Something went wrong!");
      }
    } catch (error: any) {
      console.log("Error: ", error);
      toast.error(error?.message || "Something went wrong!");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {!loading && (
        <DynamicForm
          returnAs="object"
          fields={formField}
          formData={formData}
          submitting={submitting}
          onClose={props?.onClose}
          setFormData={setFormData}
          makeApiCall={makeApiCall}
        />
      )}
    </div>
  );
};

export default SupportAgentForm;

