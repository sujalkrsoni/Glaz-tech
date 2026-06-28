"use client";

import Link from "next/link";
import { FaLock } from "react-icons/fa";
import AuthGuard from "@/components/AuthGuard";
import Wrapper from "@/components/common/Wrapper";
import { HiArrowLeft, HiHome } from "react-icons/hi";

export default function Page() {
  return (
    <AuthGuard>
      <Wrapper>
        {/* Background */}
        <div className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-slate-950 text-white">
          {/* Gradient orbs */}
          <div className="pointer-events-none absolute -left-32 -top-32 h-72 w-72 rounded-full bg-gradient-to-br from-red-500 via-pink-500 to-purple-500 opacity-40 blur-3xl" />
          <div className="pointer-events-none absolute -right-32 bottom-[-6rem] h-80 w-80 rounded-full bg-gradient-to-tr from-indigo-500 via-sky-500 to-emerald-400 opacity-40 blur-3xl" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.14),_transparent_50%),radial-gradient(circle_at_bottom,_rgba(255,255,255,0.08),_transparent_55%)]" />

          {/* Subtle grid */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.16)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.16)_1px,transparent_1px)] bg-[size:40px_40px] opacity-40" />

          {/* Main content */}
          <div className="relative z-10 max-w-3xl px-4">
            {/* Glass card */}
            <div className="group relative mx-auto overflow-hidden rounded-3xl border border-white/15 bg-white/5 px-8 py-10 shadow-[0_18px_60px_rgba(15,23,42,0.75)] backdrop-blur-2xl md:px-12 md:py-12">
              {/* Glow border */}
              <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-red-500/50 via-rose-500/30 to-purple-500/50 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40" />

              {/* Top row: Badge + code */}
              <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-red-200">
                  <span className="inline-flex h-2 w-2 rounded-full bg-red-400 shadow-[0_0_0_4px_rgba(248,113,113,0.45)]" />
                  Restricted Area
                </div>
                <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-mono text-slate-200/80">
                  Error Code:{" "}
                  <span className="text-red-300">403-AUTH-LOCKED</span>
                </div>
              </div>

              {/* Icon + title */}
              <div className="flex flex-col items-center text-center">
                {/* Icon ring */}
                <div className="relative mb-6">
                  <div className="absolute inset-0 animate-ping rounded-full border border-red-500/40" />
                  <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500 via-rose-500 to-orange-400 shadow-[0_18px_45px_rgba(248,113,113,0.55)]">
                    <FaLock className="text-3xl text-slate-950" />
                  </div>
                </div>

                <h1 className="mb-3 text-3xl font-semibold tracking-tight text-slate-50 md:text-5xl">
                  Access Denied
                </h1>

                <p className="mb-6 max-w-xl text-sm text-slate-300/80 md:text-base">
                  You don&apos;t currently have permission to view this
                  resource. If you believe this is an error, please reach out to
                  your administrator or support team with the details below.
                </p>

                {/* Context / technical card */}
                <div className="mb-8 w-full rounded-2xl border border-white/10 bg-slate-900/60 p-4 text-left shadow-inner md:p-5">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                      Request Details
                    </p>
                    <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[10px] font-mono text-slate-300">
                      status: <span className="text-red-400">403</span>
                    </span>
                  </div>
                  <div className="space-y-1.5 text-xs md:text-[13px]">
                    <div className="flex justify-between gap-4">
                      <span className="text-slate-400">
                        Access level needed
                      </span>
                      <span className="font-mono text-slate-100">
                        ROLE_ADMIN
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-slate-400">Current role</span>
                      <span className="font-mono text-slate-100">
                        ROLE_USER
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-slate-400">Session status</span>
                      <span className="font-mono text-emerald-300">
                        AUTHENTICATED
                      </span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
                  <Link
                    href="/"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/90 px-5 py-3 text-sm font-semibold text-slate-900 shadow-[0_10px_30px_rgba(15,23,42,0.45)] transition hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_20px_45px_rgba(15,23,42,0.7)] md:px-6 md:py-3.5 md:text-base"
                  >
                    <HiHome className="text-lg" />
                    Go to Dashboard
                  </Link>

                  <Link
                    href="mailto:contact@gmail.com?subject=Access%20Request%20-%20Restricted%20Area&body=Hi%20Support%2C%0D%0A%0D%0AI%27m%20seeing%20an%20%22Access%20Denied%20(403)%22%20message%20when%20trying%20to%20reach%20a%20restricted%20area.%20Could%20you%20please%20review%20my%20permissions%3F%0D%0A%0D%0AThanks!"
                    className="inline-flex items-center gap-2 rounded-xl border border-red-500/40 bg-red-500/15 px-5 py-3 text-sm font-medium text-red-100 transition hover:-translate-y-0.5 hover:border-red-400 hover:bg-red-500/25 md:px-6 md:py-3.5 md:text-base"
                  >
                    <FaLock className="text-sm" />
                    Request Access
                  </Link>

                  <button
                    type="button"
                    onClick={() => window.history.back()}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-600/60 bg-slate-900/70 px-4 py-2.5 text-xs font-medium text-slate-200 transition hover:-translate-y-0.5 hover:border-slate-400/90 hover:bg-slate-900/90 md:px-5 md:py-3 md:text-sm"
                  >
                    <HiArrowLeft className="text-base" />
                    Go Back
                  </button>
                </div>
              </div>

              {/* Bottom hint */}
              <div className="mt-8 flex flex-col items-center gap-2 text-center text-[11px] text-slate-400 md:flex-row md:justify-between md:text-xs">
                <p>
                  If this keeps happening, share this code with your
                  administrator:{" "}
                  <span className="font-mono text-slate-200">
                    REF-{new Date().getFullYear()}-403
                  </span>
                </p>
                <p className="text-slate-500">
                  Security powered by{" "}
                  <span className="font-semibold text-slate-200">
                    AuthGuard
                  </span>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </Wrapper>
    </AuthGuard>
  );
}
