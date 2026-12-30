import { useMemo, useState } from "react";
import {
  ArrowLeft,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  Clock,
  Layers,
  MapPin,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { coursesData } from "../data/coursesData";
import certificateImage from "../assets/certificate.webp";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80";

const NAV_TABS = [
  { id: "overview", label: "Overview" },
  { id: "curriculum", label: "Curriculum" },
  { id: "tools", label: "Tools & Stack" },
  { id: "careers", label: "Career Roles" },
];

export default function CourseDetail({ slug }) {
  const course = useMemo(() => {
    if (!coursesData?.length) return null;
    return (
      coursesData.find((item) => item.slug === slug || item.id === slug) ||
      null
    );
  }, [slug]);

  const [openModuleIndex, setOpenModuleIndex] = useState(0);

  if (!course) {
    return (
      <main className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center text-slate-900">
        <span className="rounded-full border border-indigo-200 bg-white/80 px-4 py-1 text-xs font-semibold tracking-wider text-indigo-700 uppercase">
          Courses
        </span>
        <h1 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          Course Not Found
        </h1>
        <p className="mt-3 max-w-md text-sm text-slate-600 sm:text-base">
          We couldn&apos;t find a course matching{" "}
          <code className="rounded bg-indigo-50 px-1.5 py-0.5 text-indigo-700">
            {slug}
          </code>
          .
        </p>
        <a
          href="/courses"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#1f3fae] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#182f85]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to All Courses
        </a>
      </main>
    );
  }

  const curriculum = Array.isArray(course.curriculum)
    ? course.curriculum.filter((m) => m?.topic || (m?.points && m.points.length))
    : [];
  const keyPoints = Array.isArray(course.keyPoints)
    ? course.keyPoints.filter(Boolean)
    : [];
  const tools = Array.isArray(course.tools) ? course.tools.filter(Boolean) : [];
  const includes = Array.isArray(course.includes)
    ? course.includes.filter(Boolean)
    : [];
  const careerRoles = Array.isArray(course.careerRoles)
    ? course.careerRoles.filter(Boolean)
    : [];

  const relatedCourses = coursesData
    .filter((c) => c.slug !== course.slug && c.category === course.category)
    .slice(0, 3);

  return (
    <main className="relative w-full pb-20 text-slate-900">
      {/* Top Breadcrumb + Hero Banner */}
      <section className="mx-auto w-[92%] pt-8 lg:w-[88%] lg:pt-12">
        <a
          href="/courses"
          className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-700 transition hover:text-[#1f3fae]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Courses
        </a>

        <div className="mt-5 overflow-hidden rounded-3xl border border-indigo-100/90 bg-white/85 shadow-[0_16px_48px_rgba(31,63,174,0.07)] backdrop-blur-md">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                    {course.category || "Skill Track"}
                  </span>
                  <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700">
                    {course.type || "Single"}
                  </span>
                  {course.level && (
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
                      {course.level}
                    </span>
                  )}
                </div>

                <h1 className="mt-4 max-w-3xl font-serif text-4xl font-semibold leading-[1.04] tracking-[-0.045em] text-slate-950 after:mt-5 after:block after:h-1 after:w-20 after:rounded-full after:bg-gradient-to-r after:from-indigo-700 after:via-violet-500 after:to-cyan-400 sm:text-5xl lg:text-[56px]">
                  {course.title}
                </h1>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {course.briefDescription ||
                    "Industry-focused training designed to build practical skills, real portfolio work, and job readiness."}
                </p>

                {/* Compact Meta Strip */}
                <div className="mt-6 flex flex-wrap gap-2.5 text-xs font-semibold text-slate-700 sm:text-sm">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-100 bg-indigo-50/60 px-3.5 py-1.5">
                    <Clock className="h-4 w-4 text-[#1f3fae]" />
                    {course.duration || "6 Months"}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-100 bg-indigo-50/60 px-3.5 py-1.5">
                    <MapPin className="h-4 w-4 text-[#1f3fae]" />
                    {course.mode || "Offline"}
                  </span>
                  {course.salaryRange && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50/70 px-3.5 py-1.5 text-emerald-800">
                      <TrendingUp className="h-4 w-4" />
                      {course.salaryRange}
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`/contact?course=${encodeURIComponent(course.slug)}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#1f3fae] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#182f85]"
                >
                  Enquire &amp; Book Counseling →
                </a>
                <a
                  href="#curriculum"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-[#1f3fae]"
                >
                  Explore Syllabus
                </a>
              </div>
            </div>

            {/* Right Visual Card */}
            <div className="relative h-[280px] overflow-hidden border-t border-indigo-100 bg-slate-900 lg:col-span-5 lg:h-[460px] lg:border-t-0 lg:border-l">
              <img
                src={course.image || FALLBACK_IMAGE}
                alt={course.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
              <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/15 bg-slate-950/65 p-4 text-white backdrop-blur-md">
                <div className="flex items-center justify-between text-xs text-indigo-200">
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <Award className="h-4 w-4" />
                    NetTech India Certification
                  </span>
                  <span>{course.type === "Bundle" ? `${includes.length || 1} Modules` : "Focused Track"}</span>
                </div>
                <p className="mt-1.5 text-xs text-slate-200">
                  Classroom mentoring, practical labs, and placement guidance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Section Anchor Bar */}
      <div className="sticky top-3 z-30 mx-auto mt-6 w-[92%] lg:w-[88%]">
        <div className="flex items-center justify-between gap-4 overflow-x-auto rounded-2xl border border-indigo-100 bg-white/90 px-4 py-2.5 shadow-sm backdrop-blur-md">
          <div className="flex items-center gap-2 sm:gap-5">
            {NAV_TABS.map((tab) => (
              <a
                key={tab.id}
                href={`#${tab.id}`}
                className="whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-indigo-50 hover:text-[#1f3fae] sm:text-sm"
              >
                {tab.label}
              </a>
            ))}
          </div>
          <span className="hidden shrink-0 text-xs font-medium text-slate-500 md:inline">
            {course.duration || "6 Months"} • {course.mode || "Offline"}
          </span>
        </div>
      </div>

      {/* Main Content + Sticky Enrollment Summary */}
      <section className="mx-auto mt-8 grid w-[92%] grid-cols-1 gap-8 lg:w-[88%] lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8">
          {/* 1. Overview & Key Points */}
          <div
            id="overview"
            className="scroll-mt-24 rounded-3xl border border-indigo-100/90 bg-white/90 p-6 shadow-sm sm:p-8"
          >
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-indigo-700 uppercase">
              <Sparkles className="h-4 w-4" />
              Course Overview
            </div>
            <h2 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
              What You&apos;ll Gain From This Program
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {course.briefDescription ||
                "Detailed course overview is being finalized. Contact our counselors for batch timings and syllabus walkthroughs."}
            </p>

            {keyPoints.length > 0 && (
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {keyPoints.map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 p-4"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1f3fae]" />
                    <p className="text-sm leading-snug text-slate-700">{point}</p>
                  </div>
                ))}
              </div>
            )}

            {course.type === "Bundle" && includes.length > 0 && (
              <div className="mt-7 rounded-2xl border border-indigo-100 bg-indigo-50/40 p-5">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#1f3fae] uppercase">
                  <Layers className="h-4 w-4" />
                  Included in This Bundle
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {includes.map((mod) => (
                    <span
                      key={mod}
                      className="rounded-full border border-indigo-200/80 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800"
                    >
                      {mod}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 2. Curriculum Accordion (Single-open shutter) */}
          <div
            id="curriculum"
            className="scroll-mt-24 rounded-3xl border border-indigo-100/90 bg-white/90 p-6 shadow-sm sm:p-8"
          >
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-indigo-700 uppercase">
              <BookOpen className="h-4 w-4" />
              Structured Syllabus
            </div>
            <h2 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
              Course Curriculum
            </h2>

            {curriculum.length > 0 ? (
              <div className="mt-5 divide-y divide-slate-200/80 overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
                {curriculum.map((mod, idx) => {
                  const isOpen = openModuleIndex === idx;
                  const points = Array.isArray(mod.points)
                    ? mod.points.filter(Boolean)
                    : [];
                  return (
                    <div key={`${mod.topic}-${idx}`}>
                      <button
                        type="button"
                        onClick={() => setOpenModuleIndex(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-indigo-50/50"
                      >
                        <div className="flex items-center gap-3">
                          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-indigo-50 text-xs font-bold text-[#1f3fae]">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span className="text-sm font-bold text-slate-900 sm:text-base">
                            {mod.topic || `Module ${idx + 1}`}
                          </span>
                        </div>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-[#1f3fae]" : ""
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="border-t border-slate-100 bg-slate-50/60 px-5 py-4">
                          {points.length > 0 ? (
                            <ul className="space-y-2">
                              {points.map((pt) => (
                                <li
                                  key={pt}
                                  className="flex items-start gap-2.5 text-sm text-slate-700"
                                >
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1f3fae]" />
                                  <span>{pt}</span>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="text-sm text-slate-500">
                              Topics for this module will be added soon.
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-6 text-sm text-slate-600">
                Full module-by-module syllabus details are being updated for{" "}
                <strong className="text-slate-900">{course.title}</strong>.
              </div>
            )}
          </div>

          {/* 3. Tools & Stack */}
          <div
            id="tools"
            className="scroll-mt-24 rounded-3xl border border-indigo-100/90 bg-white/90 p-6 shadow-sm sm:p-8"
          >
            <h2 className="font-serif text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">
              Tools, Platforms &amp; Technologies
            </h2>
            {tools.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-2.5">
                {tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-xl border border-indigo-100 bg-indigo-50/50 px-4 py-2 text-sm font-semibold text-slate-800"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-sm text-slate-500">
                Lab tools and software stack details will be added soon.
              </p>
            )}
          </div>

          {/* 4. Career Roles */}
          <div
            id="careers"
            className="scroll-mt-24 rounded-3xl border border-indigo-100/90 bg-white/90 p-6 shadow-sm sm:p-8"
          >
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-indigo-700 uppercase">
              <Briefcase className="h-4 w-4" />
              Outcomes
            </div>
            <h2 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
              Career Roles After Completion
            </h2>
            {careerRoles.length > 0 ? (
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {careerRoles.map((role) => (
                  <div
                    key={role}
                    className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 text-sm font-semibold text-slate-800"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#1f3fae]" />
                    {role}
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-sm text-slate-500">
                Target job roles for this track will be added soon.
              </p>
            )}
          </div>
        </div>

        {/* Sticky Sidebar Enrollment Card */}
        <aside className="lg:col-span-4">
          <div className="sticky top-20 space-y-5">
            <div className="flex flex-col items-center overflow-hidden rounded-3xl border border-indigo-100 bg-white/95 p-5 shadow-[0_14px_38px_rgba(31,63,174,0.08)]">
              <p className="text-xs font-bold tracking-wider text-indigo-700 uppercase ">
                Earn a Valid Certificate
              </p>
              <img
                src={certificateImage}
                alt="NetTech India course certificate"
                loading="lazy"
                className="mt-4 w-full rounded-2xl border border-slate-200 object-cover"
              />
            </div>

          <div className="space-y-6 rounded-3xl border border-indigo-100 bg-white/95 p-6 shadow-[0_14px_38px_rgba(31,63,174,0.08)]">
            <div className="flex flex-col ">
              <p className="text-xs font-bold tracking-wider text-indigo-700 uppercase self-center">
                Program Snapshot
              </p>
              <hr className="border-gray-300 my-2" ></hr>
              <h3 className="mt-1 font-serif text-xl font-semibold tracking-tight text-slate-950">
                {course.title}
              </h3>
            </div>

            <dl className="space-y-3 border-y border-slate-100 py-4 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-slate-500">Format</dt>
                <dd className="font-semibold text-slate-900">
                  {course.type || "Single"}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-500">Duration</dt>
                <dd className="font-semibold text-slate-900">
                  {course.duration || "6 Months"}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-500">Mode</dt>
                <dd className="font-semibold text-slate-900">
                  {course.mode || "Offline"}
                </dd>
              </div>
              {course.level && (
                <div className="flex items-center justify-between">
                  <dt className="text-slate-500">Level</dt>
                  <dd className="font-semibold text-slate-900">
                    {course.level}
                  </dd>
                </div>
              )}
              {course.salaryRange && (
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-slate-500">Salary Range</dt>
                  <dd className="text-right font-semibold text-emerald-700">
                    {course.salaryRange}
                  </dd>
                </div>
              )}
            </dl>

            <a
              href={`/contact?course=${encodeURIComponent(course.slug)}`}
              className="block w-full rounded-full bg-[#1f3fae] px-5 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-[#182f85]"
            >
              Request Fee &amp; Branch Info →
            </a>

            <a
              href="/placement"
              className="block w-full rounded-full border border-slate-200 bg-slate-50 px-5 py-3 text-center text-sm font-semibold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50/50"
            >
              View Placement Process
            </a>
          </div>
          </div>
        </aside>
      </section>

      {/* Related Courses */}
      {relatedCourses.length > 0 && (
        <section className="mx-auto mt-14 w-[92%] lg:w-[88%]">
          <h2 className="font-serif text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">
            More in {course.category}
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {relatedCourses.map((item) => (
              <a
                key={item.slug}
                href={`/courses/${encodeURIComponent(item.slug)}`}
                className="group rounded-2xl border border-indigo-100 bg-white/90 p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md"
              >
                <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-indigo-700">
                  {item.type || "Single"}
                </span>
                <h3 className="mt-3 font-serif text-lg font-semibold tracking-tight text-slate-900 group-hover:text-[#1f3fae]">
                  {item.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                  {item.briefDescription || "Explore syllabus, tools, and career outcomes."}
                </p>
                <span className="mt-4 inline-block text-xs font-semibold text-[#1f3fae]">
                  View details →
                </span>
              </a>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
