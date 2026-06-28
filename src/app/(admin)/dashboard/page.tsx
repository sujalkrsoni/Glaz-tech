"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useMemo } from "react";

import AuthGuard from "@/components/AuthGuard";
import Wrapper from "@/components/common/Wrapper";
import { useAuth } from "@/context/AuthContext";
import { combineParentTabs, flattenTabs, tabs, type TabItem } from "@/data/tabs";

type ParentTab = TabItem & { tabs?: TabItem[] };

const SectionCard = ({
  title,
  description,
  links,
}: {
  title: string;
  description: string;
  links: TabItem[];
}) => (
  <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm">
    <div className="mb-4">
      <p className="text-lg font-semibold text-slate-900">{title}</p>
      <p className="mt-1 text-sm text-slate-500">{description}</p>
    </div>
    <div className="grid gap-3">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 transition hover:bg-white hover:border-sky-200"
        >
          <div>
            <p className="font-medium text-slate-900">{link.label}</p>
            <p className="text-sm text-slate-500">{link.pageTitle}</p>
          </div>
          <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-sky-600" />
        </Link>
      ))}
    </div>
  </div>
);

export default function DashboardPage() {
  const { user } = useAuth();

  const visibleSections = useMemo(() => {
    const flattened = flattenTabs(tabs);
    const permissions = user?.role?.permissions;

    const filtered =
      permissions && permissions.length > 0
        ? flattened.filter((tab) =>
            permissions.some(
              (permission: any) =>
                permission?.module === tab.permission && permission?.access?.read
            )
          )
        : flattened;

    return combineParentTabs(filtered) as ParentTab[];
  }, [user?.role?.permissions]);

  const topLevelLinks = useMemo(
    () => visibleSections.filter((section) => !section.tabs?.length && section.href),
    [visibleSections]
  );

  const groupedLinks = useMemo(
    () => visibleSections.filter((section) => section.tabs && section.tabs.length > 0),
    [visibleSections]
  );

  const displaySections = useMemo(() => {
    const identitySection = groupedLinks.find(
      (section) => section.label === "Identity & Access Control"
    );
    const productSection = groupedLinks.find(
      (section) => section.label === "Product Management"
    );

    const mergedSections: ParentTab[] = [];

    if (identitySection || productSection) {
      mergedSections.push({
        ...(identitySection || productSection)!,
        label: "Identity & Product Management",
        pageTitle: "Access control and product workflows",
        tabs: [
          ...(identitySection?.tabs || []),
          ...(productSection?.tabs || []),
        ],
      });
    }

    groupedLinks.forEach((section) => {
      if (
        section.label !== "Identity & Access Control" &&
        section.label !== "Product Management"
      ) {
        mergedSections.push(section);
      }
    });

    return mergedSections;
  }, [groupedLinks]);

  const totalWorkflows = useMemo(
    () =>
      displaySections.reduce((sum, section) => sum + (section.tabs?.length || 0), topLevelLinks.length),
    [displaySections, topLevelLinks.length]
  );

  return (
    <AuthGuard>
      <Wrapper>
        <div className="space-y-6 p-2 md:p-4">
          <section className="rounded-[2rem] border border-slate-200 bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 p-6 text-white shadow-xl">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-200/90">
                  Glaztech Admin Dashboard
                </p>
                <h1 className="mt-3 text-3xl font-semibold md:text-4xl">
                  A simple control panel for content, catalog, inquiries, and access management.
                </h1>
                <p className="mt-3 text-sm leading-6 text-slate-300 md:text-base">
                  This dashboard is intentionally minimal. Use it as a clean entry point into the
                  workflows already configured in the admin panel.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-300">Sections</p>
                  <p className="mt-2 text-2xl font-semibold">{groupedLinks.length}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-300">Workflows</p>
                  <p className="mt-2 text-2xl font-semibold">{totalWorkflows}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-300">Direct Links</p>
                  <p className="mt-2 text-2xl font-semibold">{topLevelLinks.length}</p>
                </div>
              </div>
            </div>
          </section>

          <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            {displaySections.map((section) => (
              <SectionCard
                key={section.label}
                title={section.label}
                description={section.pageTitle}
                links={section.tabs || []}
              />
            ))}
          </section>
        </div>
      </Wrapper>
    </AuthGuard>
  );
}
