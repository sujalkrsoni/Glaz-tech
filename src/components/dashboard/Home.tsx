"use client";

import Link from "next/link";
import { tabs, TabItem } from "@/data/tabs";

type QuickLink = Pick<TabItem, "id" | "href" | "label" | "pageTitle" | "icon">;

const SectionCard: React.FC<{
  title: string;
  description: string;
  icon: any;
  links: QuickLink[];
}> = ({ title, description, icon: Icon, links }) => (
  <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-5 shadow-sm transition-all duration-150 hover:-translate-y-1 hover:shadow-lg">
    <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-sky-50/70 to-indigo-50/70 opacity-80" />
    <div className="relative space-y-4">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-sky-600 shadow-inner ring-1 ring-sky-100">
          <Icon className="h-5 w-5" />
        </span>
        <div>
          <p className="text-sm font-semibold text-slate-900">{title}</p>
          <p className="text-xs text-slate-600">{description}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {links.map((link) => (
          <Link
            key={link.id}
            href={link.href}
            className="group inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-sky-200 hover:text-sky-700"
          >
            {link.icon && (
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition group-hover:bg-sky-50 group-hover:text-sky-700">
                <link.icon className="h-3.5 w-3.5" />
              </span>
            )}
            <span>{link.label}</span>
          </Link>
        ))}
      </div>
    </div>
  </div>
);

const DashboardHome: React.FC = () => {
  const featureGroups = tabs.filter((tab) => tab.tabs && tab.tabs.length > 0);

  const quickTiles = featureGroups.map((section) => ({
    title: section.label,
    description: section.pageTitle,
    icon: section.icon,
    links: (section.tabs || []).map((child) => ({
      id: child.id,
      href: child.href,
      label: child.label,
      pageTitle: child.pageTitle,
      icon: child.icon,
    })),
  }));

  return (
    <div className="space-y-6">
      <div className="overflow-hidden rounded-3xl border border-slate-100 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-6 text-white shadow-lg">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/70">
              Admin Command Center
            </p>
            <h1 className="text-3xl font-semibold md:text-4xl">
              Glaztech navigation hub
            </h1>
            <p className="text-sm text-white/80 md:max-w-2xl">
              Navigate straight to the areas you manage most: access control,
              content, products, inquiries, and operational workflows. Each tile
              below links to the exact workflow defined in your tab configuration.
            </p>
          </div>
          <div className="rounded-2xl bg-white/10 px-4 py-3 text-xs uppercase tracking-[0.28em] text-white/80 ring-1 ring-white/20">
            Tabs-driven layout
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {quickTiles.map((tile) => (
          <SectionCard key={tile.title} {...tile} />
        ))}
      </div>
    </div>
  );
};

export default DashboardHome;
