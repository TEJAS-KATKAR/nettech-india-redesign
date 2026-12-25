import React from "react";
import {
  UserPlus,
  Monitor,
  FileText,
  MessageSquare,
  Code2,
  Briefcase,
  Award,
  Building2,
  Users,
  CheckCircle2,
  Layers,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import Universities from "../components/main/universities";
import Testimonials from "../components/main/testimonials";
import PlacementSection from "../components/main/placement";

const STATS = [
  { value: "4000+", label: "Hiring Companies", icon: Building2 },
  { value: "80K+", label: "Students Placed", icon: Users },
  { value: "100%", label: "Placement Assistance", icon: CheckCircle2 },
  { value: "200+", label: "Technologies", icon: Layers },
];

const NETTECH_PROCESS = [
  {
    step: "01",
    tag: "Registration",
    title: "Counseling & Registration",
    icon: UserPlus,
  },
  {
    step: "02",
    tag: "Tech Training",
    title: "Technical Training",
    icon: Monitor,
  },
  {
    step: "03",
    tag: "Soft Skills",
    title: "Soft Skills Training",
    icon: FileText,
  },
  {
    step: "04",
    tag: "HR Mocks",
    title: "HR Mock Interviews",
    icon: MessageSquare,
  },
  {
    step: "05",
    tag: "Tech Mocks",
    title: "Technical Mock Tests",
    icon: Code2,
  },
  {
    step: "06",
    tag: "Drives",
    title: "Placement Drives",
    icon: Briefcase,
  },
  {
    step: "07",
    tag: "Support",
    title: "Post-Placement Support",
    icon: Award,
  },
];

const COLLEGE_PROCESS = [
  {
    step: "01",
    tag: "Registration",
    title: "Register with Us",
    icon: UserPlus,
  },
  {
    step: "02",
    tag: "Mock",
    title: "HR Mock Interview",
    icon: MessageSquare,
  },
  {
    step: "03",
    tag: "Technical",
    title: "Technical Assessment",
    icon: Code2,
  },
  {
    step: "04",
    tag: "Job",
    title: "Access Job Opportunities",
    icon: Briefcase,
  },
];

export default function Placement() {
  return (
    <main className="relative w-full overflow-hidden text-slate-900">
      <style>{`
        .text-outline-blue {
          color: transparent;
          -webkit-text-stroke: 1.5px #3b5bdb;
        }
        @media (max-width: 640px) {
          .text-outline-blue {
            -webkit-text-stroke: 1px #3b5bdb;
          }
        }
      `}</style>

      {/* Subtle hairline background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(99,102,241,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(99,102,241,0.08) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        {/* ============================================================
            1. HERO — GET PLACED IN TOP COMPANIES
        ============================================================ */}
        <section className="mx-auto max-w-4xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-white/85 px-4 py-1.5 text-xs font-semibold tracking-wider text-indigo-700 uppercase shadow-sm backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5" />
            Placements • NetTech India
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Get Placed in{" "}
            <span className="text-outline-blue block sm:inline">
              Top Companies
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            We bridge the gap between learning and earning with 4000+ hiring
            partners. From interview preparation to final placement, we guide
            you at every step.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#1f3fae] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#182f85]"
            >
              Quick Enquiry
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#placement-process"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-xs transition hover:border-indigo-400 hover:text-indigo-700"
            >
              View Process
            </a>
          </div>
        </section>

        {/* ============================================================
            2. WHY CHOOSE NETTECH INDIA — STATS STRIP
        ============================================================ */}
        <section className="mt-12 lg:mt-16">
          <p className="mb-5 text-center text-xs font-semibold tracking-[0.2em] text-slate-500 uppercase">
            Why Choose NetTech India
          </p>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {STATS.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="flex flex-col items-center rounded-2xl border border-slate-200/80 bg-white/90 p-5 text-center shadow-[0_8px_24px_rgba(30,41,59,0.04)] backdrop-blur-md transition hover:-translate-y-0.5 hover:border-indigo-200 sm:p-6"
                >
                  <div className="mb-2.5 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-semibold tracking-wide text-slate-500 uppercase">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ============================================================
            3. PLACEMENT PROCESS FOR NETTECH INDIA (7 STEPS)
        ============================================================ */}
        <section id="placement-process" className="mt-16 scroll-mt-24 lg:mt-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-indigo-600 uppercase">
              Step-by-Step Roadmap
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Placement Process for{" "}
              <span className="text-outline-blue">NetTech India</span>
            </h2>
          </div>

          <div className="mt-8 rounded-3xl border border-slate-200/80 bg-white/85 p-5 shadow-[0_12px_36px_rgba(30,41,59,0.05)] backdrop-blur-md sm:p-8">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-7">
              {NETTECH_PROCESS.map((item, idx) => {
                const Icon = item.icon;
                const isLast = idx === NETTECH_PROCESS.length - 1;
                return (
                  <div
                    key={item.step}
                    className="group relative flex flex-col items-center rounded-2xl border border-slate-200/80 bg-gradient-to-b from-white to-indigo-50/30 p-4 text-center transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md"
                  >
                    {/* Icon circle */}
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-indigo-200/80 bg-indigo-50 text-indigo-700 transition group-hover:bg-indigo-700 group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>

                    {/* Step badge */}
                    <span className="mt-3 rounded-full bg-slate-900 px-2.5 py-0.5 text-[11px] font-bold text-white">
                      {item.step}
                    </span>

                    <p className="mt-1.5 text-[11px] font-semibold tracking-wide text-indigo-600 uppercase">
                      {item.tag}
                    </p>

                    <h3 className="mt-1 text-xs font-bold leading-snug text-slate-800 sm:text-[13px]">
                      {item.title}
                    </h3>

                    {/* Connector arrow on desktop */}
                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-3 top-1/2 hidden -translate-y-1/2 text-indigo-300 lg:block"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================================================
            4. PLACEMENT PROCESS FOR COLLEGE STUDENTS (4 STEPS)
        ============================================================ */}
        <section className="mt-12 lg:mt-16">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Placement Process for{" "}
              <span className="text-outline-blue">College Students</span>
            </h2>
          </div>

          <div className="mt-8 rounded-3xl border border-indigo-200/70 bg-white/85 p-5 shadow-[0_12px_36px_rgba(30,41,59,0.05)] backdrop-blur-md sm:p-8">
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {COLLEGE_PROCESS.map((item, idx) => {
                const Icon = item.icon;
                const isLast = idx === COLLEGE_PROCESS.length - 1;
                return (
                  <div
                    key={item.step}
                    className="group relative flex flex-col items-center rounded-2xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50/70 p-5 text-center transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-indigo-200/80 bg-indigo-50 text-indigo-700 transition group-hover:bg-indigo-700 group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>

                    <span className="mt-3 rounded-full bg-indigo-700 px-3 py-0.5 text-xs font-bold text-white">
                      {item.step}
                    </span>

                    <p className="mt-2 text-xs font-semibold tracking-wide text-indigo-600 uppercase">
                      {item.tag}
                    </p>

                    <h3 className="mt-1 text-sm font-bold text-slate-900">
                      {item.title}
                    </h3>

                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-4 top-1/2 hidden -translate-y-1/2 text-indigo-300 lg:block"
                      >
                        <ArrowRight className="h-5 w-5" />
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      {/* ============================================================
          5. REUSABLE SECTIONS (Uncomment imports above to plug them in)
      ============================================================ */}
      <Universities/>
      <PlacementSection />
      <Testimonials/>
    </main>
  );
}
