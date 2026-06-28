"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { endpoints } from "@/data/endpoints";
import DynamicForm from "@/components/common/DynamicForm";
import { Fetch, Post, Put } from "@/hooks/apiUtils";
import { populateFormData, populateFormFields } from "@/hooks/general";

interface Props {
  data?: any;
  onClose?: any;
  formType: any;
  setPaginate?: any;
  setFilteredData?: any;
}

const SpacedTaskForm: React.FC<Props> = (props: any) => {
  const { data, formType } = props;
  const [submitting, setSubmitting] = useState(false);
  const [userOptions, setUserOptions] = useState<
    { label: string; value: string }[]
  >([]);
  const [questionOptions, setQuestionOptions] = useState<
    { label: string; value: string }[]
  >([]);
  const [attemptOptions, setAttemptOptions] = useState<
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

  useEffect(() => {
    const loadQuestions = async () => {
      try {
        const resp: any = await Fetch(
          endpoints.Question.url,
          { pagination: false },
          5000,
          true,
          false
        );
        const list = resp?.data?.result ?? resp?.data ?? [];
        if (Array.isArray(list)) {
          setQuestionOptions(
            list.map((q: any) => ({
              label: q._id,
              value: q.prompt?.slice(0, 60) || q.title || q._id,
            }))
          );
        }
      } catch (error) {
        console.error("Failed to load questions", error);
      }
    };

    const loadAttempts = async () => {
      try {
        const resp: any = await Fetch(
          "api/practice/attempts",
          { pagination: false },
          5000,
          true,
          false
        );
        const list = resp?.data?.result ?? resp?.data ?? [];
        if (Array.isArray(list)) {
          setAttemptOptions(
            list?.length
              ? list.map((a: any) => ({
                  value: a._id,
                  label: a._id,
                }))
              : []
          );
        }
      } catch (error) {
        console.error("Failed to load attempts", error);
      }
    };

    loadQuestions();
    loadAttempts();
  }, []);

  const fields = useMemo(
    () => [
      {
        label: "User",
        type: "select",
        name: "userId",
        required: true,
        options: userOptions,
        placeholder: "Select user",
      },
      {
        type: "select",
        name: "questionId",
        label: "Question",
        required: true,
        placeholder: "Select question",
        options: questionOptions,
      },
      {
        type: "select",
        name: "sourceAttemptId",
        label: "Source Attempt",
        placeholder: "Select attempt (optional)",
        options: [{ label: "", value: "None" }, ...attemptOptions],
      },
      {
        type: "date",
        name: "dueAt",
        label: "Due At",
        required: true,
        placeholder: "Select due date",
      },
      {
        type: "select",
        name: "status",
        label: "Status",
        required: true,
        options: [
          { value: "Pending", label: "pending" },
          { value: "Completed", label: "completed" },
        ],
      },
    ],
    // eslint-disable-next-line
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

      if (!updatedData?.sourceAttemptId) delete updatedData?.sourceAttemptId;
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

export default SpacedTaskForm;
