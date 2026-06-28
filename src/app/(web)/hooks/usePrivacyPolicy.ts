import { useEffect, useState } from "react";

export interface PrivacyPolicy {
  _id: string;
  title: string;
  content: string;
  version?: string;
  effectiveFrom?: string;
  createdAt?: string;
  updatedAt?: string;
}

interface UsePrivacyPolicyState {
  policy: PrivacyPolicy | null;
  loading: boolean;
  error: string | null;
}

const BASEURL = (process.env.NEXT_PUBLIC_BASE_URL || "").replace(/\/$/, "");

export function usePrivacyPolicy() {
  const [state, setState] = useState<UsePrivacyPolicyState>({
    policy: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchPrivacyPolicy = async () => {
      try {
        setState((prev) => ({ ...prev, loading: true, error: null }));

        const url = `${BASEURL}/api/privacy-policy/public`;
        const response = await fetch(url, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          if (response.status === 404) {
            setState((prev) => ({
              ...prev,
              policy: null,
              loading: false,
              error: null,
            }));
            return;
          }
          const body = await response.json().catch(() => null);
          const apiMessage =
            body && typeof body === "object" ? body.message : null;
          throw new Error(
            `Failed to fetch privacy policy: ${apiMessage || response.statusText}`,
          );
        }

        const data = await response.json();
        const policy: PrivacyPolicy | null =
          data?.data && typeof data.data === "object" ? data.data : null;

        setState((prev) => ({
          ...prev,
          policy,
          loading: false,
          error: null,
        }));
      } catch (error) {
        const errorMessage =
          error instanceof Error
            ? error.message
            : "Failed to fetch privacy policy";
        setState((prev) => ({
          ...prev,
          loading: false,
          error: errorMessage,
        }));
      }
    };

    fetchPrivacyPolicy();
  }, []);

  return {
    policy: state.policy,
    loading: state.loading,
    error: state.error,
  };
}
