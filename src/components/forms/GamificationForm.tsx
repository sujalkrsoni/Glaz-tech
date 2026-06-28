"use client";

import { toast } from "react-toastify";
import { endpoints } from "@/data/endpoints";
import { Fetch, Post, Put } from "@/hooks/apiUtils";
import { useEffect, useMemo, useState } from "react";
import DynamicForm from "@/components/common/DynamicForm";
import { populateFormData, populateFormFields } from "@/hooks/general";

interface Props {
  data?: any;
  onClose?: any;
  formType: any;
  setPaginate?: any;
  setFilteredData?: any;
}

const GamificationForm: React.FC<Props> = (props: any) => {
  const { data, formType } = props;
  const [submitting, setSubmitting] = useState(false);
  const [userOptions, setUserOptions] = useState<
    { label: string; value: string }[]
  >([]);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const resp: any = await Fetch(
          endpoints.User.url,
          { pagination: false, fields: "_id,firstName,lastName,email" },
          5000,
          true,
          false
        );
        const list = resp?.data?.result ?? resp?.data ?? [];
        if (Array.isArray(list)) {
          const opts = list.map((u: any) => ({
            label: u._id,
            value:
              [u.firstName, u.lastName].filter(Boolean).join(" ").trim() +
                " " +
                u.email || "Unnamed",
          }));
          setUserOptions(opts);
        }
      } catch (error) {
        console.error("Failed to load users", error);
      }
    };
    loadUsers();
  }, []);

  const fields = useMemo(
    () => [
      {
        type: "select",
        name: "userId",
        label: "User",
        required: true,
        placeholder: "Select user",
        options: userOptions,
      },
      {
        type: "number",
        name: "xp",
        label: "XP",
        required: true,
        placeholder: "Enter XP points",
      },
      {
        type: "number",
        name: "streak",
        label: "Streak",
        required: true,
        placeholder: "Enter streak count",
      },
      {
        name: "badges",
        label: "Badges",
        widthFull: true,
        type: "arrayOfString",
        placeholder: "Add badge names",
      },
    ],
    [userOptions]
  );

  const formFields = data?._id ? populateFormFields(fields, data) : fields;
  const [formData, setFormData] = useState<any>(
    data?._id ? populateFormData(fields, data) : {}
  );

  const makeApiCall = async (updatedData: any) => {
    try {
      const url = endpoints[formType]?.url;
      setSubmitting(true);
      const response: any = data?._id
        ? await Put(`${url}/${data?._id}`, updatedData)
        : await Post(url, updatedData);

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
    <DynamicForm
      returnAs="object"
      fields={formFields}
      formData={formData}
      submitting={submitting}
      onClose={props?.onClose}
      setFormData={setFormData}
      makeApiCall={makeApiCall}
    />
  );
};

export default GamificationForm;
