"use client";

import { toast } from "react-toastify";
import { endpoints } from "@/data/endpoints";
import { Fetch, Post, Put } from "@/hooks/apiUtils";
import { useEffect, useMemo, useState } from "react";
import DynamicForm from "@/components/common/DynamicForm";
import { b2bSubscriptionType } from "@/components/formTypes/b2bSubscriptionType";
import {
  deepUnflatten,
  populateFormData,
  populateFormFields,
} from "@/hooks/general";

interface B2bSubscriptionFormProps {
  data?: any;
  onClose?: any;
  formType: string;
  setPaginate?: any;
  setFilteredData?: any;
}

const B2bSubscriptionForm: React.FC<B2bSubscriptionFormProps> = (props) => {
  const data = props.data;
  const formType = props.formType;
  const [submitting, setSubmitting] = useState(false);
  const [accountSearch, setAccountSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("agent");
  const [accountsLoading, setAccountsLoading] = useState(false);
  const [accountOptions, setAccountOptions] = useState<any[]>([]);
  const [bulkCreate, setBulkCreate] = useState(false);
  const [plansLoading, setPlansLoading] = useState(false);
  const [planOptions, setPlanOptions] = useState<any[]>([]);
  const formField = data?._id
    ? populateFormFields(b2bSubscriptionType, data)
    : b2bSubscriptionType;
  const formFields = useMemo(
    () =>
      formField.filter(
        (field: any) => !["account", "planId"].includes(field.name)
      ),
    [formField]
  );
  const [formData, setFormData] = useState<any>(
    data?._id ? populateFormData(b2bSubscriptionType, data) : {}
  );

  useEffect(() => {
    if (data?.account?._id) {
      setFormData((prev: any) => ({ ...prev, account: data.account._id }));
    }
  }, [data]);

  const parseAccounts = (response: any) => {
    if (Array.isArray(response?.data)) return response.data;
    if (Array.isArray(response?.data?.result)) return response.data.result;
    if (Array.isArray(response?.data)) return response.data;
    return [];
  };

  const buildAccountLabel = (account: any) => {
    const agency =
      account?.agentProfile?.companyName ||
      account?.ownerProfile?.agencyName ||
      "-";
    const identity = account?.name || account?.email || account?._id;
    return `${identity} • ${account?.role || "unknown"} • ${agency}`;
  };

  const fetchAccounts = async () => {
    try {
      setAccountsLoading(true);
      const params: Record<string, any> = {
        pagination: "false",
        limit: 200,
      };
      if (roleFilter && roleFilter !== "all") params.role = roleFilter;
      if (accountSearch) {
        params.search = accountSearch;
        params.searchkey =
          "name,email,mobile,agentProfile.companyName,ownerProfile.agencyName";
      }

      const response: any = await Fetch(
        "api/ad-b2b/accounts",
        params,
        10000,
        true,
        false
      );
      const accounts = parseAccounts(response);
      const options = accounts.map((account: any) => ({
        value: account._id,
        label: buildAccountLabel(account),
        role: account.role,
      }));
      setAccountOptions(options);
    } catch (error: any) {
      toast.error(error?.message || "Failed to fetch accounts");
    } finally {
      setAccountsLoading(false);
    }
  };

  const fetchPlans = async () => {
    try {
      setPlansLoading(true);
      const response: any = await Fetch(
        "api/ad-b2b/subscription-plans",
        { pagination: "false", isActive: true },
        10000,
        true,
        false
      );
      const plans = parseAccounts(response);
      const options = plans.map((plan: any) => ({
        value: plan._id,
        label: `${plan.name} • ${plan.roleScope} • ${plan.currency || "INR"} ${
          plan.price || 0
        }`,
      }));
      setPlanOptions(options);
    } catch (error: any) {
      toast.error(error?.message || "Failed to fetch plans");
    } finally {
      setPlansLoading(false);
    }
  };

  const makeApiCall = async (updatedData: any) => {
    try {
      const url = endpoints[formType]?.url;
      if (!url) return toast.error("Missing endpoint configuration");

      setSubmitting(true);
      const payload: any = deepUnflatten(updatedData);

      if (!payload.planId) {
        return toast.error("Plan is required");
      }

      if (!data?._id && bulkCreate) {
        const candidates = accountOptions.filter((option) =>
          roleFilter === "all" ? true : option.role === roleFilter
        );
        if (!candidates.length) {
          return toast.error("No matching accounts loaded for bulk create");
        }

        let successCount = 0;
        for (const account of candidates) {
          try {
            await Post(url, { ...payload, account: account.value });
            successCount += 1;
          } catch (error: any) {
            toast.error(
              error?.message ||
                `Failed to create subscription for ${account.label}`
            );
          }
        }

        toast.success(`Created ${successCount} subscription(s)`);
      } else {
        if (!payload.account) {
          return toast.error("Account is required");
        }

        const response: any = data?._id
          ? await Put(`${url}/${data?._id}`, payload)
          : await Post(url, payload);

        if (response.success) {
          toast.success(
            data?._id
              ? "Subscription updated successfully!"
              : "Subscription created successfully!"
          );
        } else {
          const errorMessage =
            response?.message || response?.error || "Something went wrong!";
          toast.error(errorMessage);
        }
      }

      const resp: any = await Fetch(url, {}, 5000, true, false);
      if (resp?.success) {
        if (Array.isArray(resp?.data?.result)) {
          props?.setFilteredData(resp?.data?.result);
        } else if (resp?.data) {
          props?.setFilteredData(
            Array.isArray(resp.data) ? resp.data : [resp.data]
          );
        }
      }
      if (resp?.success && resp?.data?.pagination)
        props?.setPaginate(resp?.data?.pagination);
      props.onClose?.();
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.message ||
        error?.message ||
        "Something went wrong!";
      toast.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="mb-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
        <div className="mb-3 flex flex-col gap-2">
          <p className="text-sm font-semibold text-slate-700">Account Lookup</p>
          <p className="text-xs text-slate-500">
            Search by name, email, or agency/company. Select an account to
            prefill the Account ID.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-slate-600">Role</label>
            <select
              value={roleFilter}
              onChange={(event) => setRoleFilter(event.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700"
              disabled={Boolean(data?._id)}
            >
              <option value="all">All Roles</option>
              <option value="agent">Agent</option>
              <option value="driver">Driver</option>
              <option value="owner">Owner</option>
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-slate-600">
              Agency / Company
            </label>
            <input
              value={accountSearch}
              onChange={(event) => setAccountSearch(event.target.value)}
              placeholder="Search by agency or company"
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700"
              disabled={Boolean(data?._id)}
            />
          </div>
          <div className="flex items-end">
            <button
              type="button"
              onClick={fetchAccounts}
              className="w-full rounded-lg bg-primary px-3 py-2 text-sm text-white transition hover:opacity-90"
              disabled={accountsLoading || Boolean(data?._id)}
            >
              {accountsLoading ? "Searching..." : "Search Accounts"}
            </button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-slate-600">
              Select Account
            </label>
            <select
              value={formData.account || ""}
              onChange={(event) =>
                setFormData((prev: any) => ({
                  ...prev,
                  account: event.target.value,
                }))
              }
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700"
              disabled={Boolean(data?._id)}
            >
              <option value="">Select an account</option>
              {accountOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-slate-600">
              Account ID (manual)
            </label>
            <input
              value={formData.account || ""}
              onChange={(event) =>
                setFormData((prev: any) => ({
                  ...prev,
                  account: event.target.value,
                }))
              }
              placeholder="Paste account ObjectId"
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700"
              disabled={Boolean(data?._id)}
            />
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2">
          <input
            id="bulkCreate"
            type="checkbox"
            className="mt-1"
            checked={bulkCreate}
            onChange={(event) => setBulkCreate(event.target.checked)}
            disabled={Boolean(data?._id)}
          />
          <label htmlFor="bulkCreate" className="text-sm text-slate-700">
            Bulk create subscriptions for all loaded accounts (use role filter
            and agency search).
          </label>
        </div>
      </div>

      <div className="mb-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
        <div className="mb-3 flex flex-col gap-2">
          <p className="text-sm font-semibold text-slate-700">Plan Selection</p>
          <p className="text-xs text-slate-500">
            Choose a plan ID. The snapshot is captured on the backend.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-slate-600">Plan</label>
            <select
              value={formData.planId || ""}
              onChange={(event) =>
                setFormData((prev: any) => ({
                  ...prev,
                  planId: event.target.value,
                }))
              }
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700"
            >
              <option value="">Select a plan</option>
              {planOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-end">
            <button
              type="button"
              onClick={fetchPlans}
              className="w-full rounded-lg bg-primary px-3 py-2 text-sm text-white transition hover:opacity-90"
              disabled={plansLoading}
            >
              {plansLoading ? "Loading..." : "Load Plans"}
            </button>
          </div>
        </div>
      </div>

      <DynamicForm
        returnAs="object"
        fields={formFields}
        formData={formData}
        submitting={submitting}
        onClose={props?.onClose}
        setFormData={setFormData}
        makeApiCall={makeApiCall}
      />
    </div>
  );
};

export default B2bSubscriptionForm;
