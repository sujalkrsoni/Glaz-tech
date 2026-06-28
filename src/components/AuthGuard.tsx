"use client";

import Loader from "./common/Loader";
import { useCallback, useEffect, useState } from "react";
import { flattenTabs, tabs } from "@/data/tabs";
import { useAuth } from "../context/AuthContext";
import { usePathname, useRouter } from "next/navigation";

const AuthGuard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const router = useRouter();
  const pathname = usePathname();
  const { token, user } = useAuth();
  const [stateReady, setStateReady] = useState(false);

  const redirection = useCallback(
    (permissions: any) => {
      const accessTabs = tabs;
      const first =
        permissions.find((item: any) => item?.access?.read)?.module || "";
      if (first) {
        let filteredTabs: any = [];
        const flattend = flattenTabs(accessTabs);
        if (permissions && permissions.length > 0) {
          filteredTabs = flattend.filter((tab) =>
            permissions.some(
              (permission: any) =>
                permission?.module === tab.permission &&
                permission?.access?.read,
            ),
          );
        }
        const link = filteredTabs.find(
          (item: any) => item.permission === first,
        )?.href;
        if (link) {
          const getPathName = localStorage.getItem("pathname");
          return router.replace(getPathName ? getPathName : link);
        } else router.replace("/no-access");
      } else router.replace("/no-access");
    },
    [router],
  );

  useEffect(() => {
    setStateReady(true);
  }, []);

  // Save last visited protected route early (before Navbar mounts)
  useEffect(() => {
    if (!stateReady) return;
    const ignore = ["/login", "/auth", "/no-access", "/"];
    if (pathname && !ignore.includes(pathname)) {
      localStorage.setItem("pathname", pathname);
    }
  }, [pathname, stateReady]);

  // Guard navigation: avoid redirect loops between /login and protected routes
  useEffect(() => {
    if (!stateReady) return;

    const hasStoredToken =
      typeof window !== "undefined" && !!localStorage.getItem("adminToken");

    // If we have a stored token but context hasn't populated yet, wait.
    if (!token) {
      if (hasStoredToken) return;
      router.replace("/login");
      return;
    }

    if (pathname === "/") {
      return redirection(user?.role?.permissions || []);
    }
  }, [pathname, redirection, router, stateReady, token, user?.role?.permissions]);

  if (
    typeof window !== "undefined" &&
    !token &&
    !localStorage.getItem("adminToken")
  ) {
    return <Loader />; // or show a loading spinner
  }

  return <>{token ? children : <Loader />}</>;
};

export default AuthGuard;
