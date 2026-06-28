import { useEffect, useState } from "react";

export interface TermsAndConditions {
  _id: string;
  title: string;
  content: string;
  version?: string;
  effectiveFrom?: string;
  createdAt?: string;
  updatedAt?: string;
}

interface UseTermsState {
  terms: TermsAndConditions | null;
  loading: boolean;
  error: string | null;
}

const BASEURL = (process.env.NEXT_PUBLIC_BASE_URL || "").replace(/\/$/, "");

export function useTermsAndConditions() {
  const [state, setState] = useState<UseTermsState>({
    terms: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchTerms = async () => {
      try {
        setState((prev) => ({ ...prev, loading: true, error: null }));

        const url = `${BASEURL}/api/terms/public`;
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
              terms: null,
              loading: false,
              error: null,
            }));
            return;
          }
          const body = await response.json().catch(() => null);
          const apiMessage =
            body && typeof body === "object" ? body.message : null;
          throw new Error(
            `Failed to fetch terms: ${apiMessage || response.statusText}`,
          );
        }

        const data = await response.json();
        const terms: TermsAndConditions | null =
          data?.data && typeof data.data === "object" ? data.data : null;

        setState((prev) => ({
          ...prev,
          terms,
          loading: false,
          error: null,
        }));
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : "Failed to fetch terms";
        setState((prev) => ({
          ...prev,
          loading: false,
          error: errorMessage,
        }));
      }
    };

    fetchTerms();
  }, []);

  return {
    terms: state.terms,
    loading: state.loading,
    error: state.error,
  };
}
