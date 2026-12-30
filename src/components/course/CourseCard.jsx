import { ArrowRight, Check, Clock, Layers, MapPin } from "lucide-react";

const toSlug = (text = "") =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export default function CourseCard({
  course,
  isCompared = false,
  compareDisabled = false,
  onToggleCompare,
  onNavigate,
}) {
  if (!course) return null;

  const href = `/courses/${encodeURIComponent(course.slug || toSlug(course.title))}`;
  const isBundle = course.type === "Bundle";
  const includes = Array.isArray(course.includes) ? course.includes.filter(Boolean) : [];
  const tools = Array.isArray(course.tools) ? course.tools.filter(Boolean) : [];

  return (
    <article
      className={`group relative flex h-full flex-col justify-between rounded-3xl border bg-white/90 p-5 shadow-[0_8px_28px_rgba(31,63,174,0.05)] backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(31,63,174,0.1)] sm:p-6 ${
        isCompared
          ? "border-[#1f3fae] ring-2 ring-[#1f3fae]/15"
          : "border-indigo-100/90 hover:border-indigo-300"
      }`}
    >
      <a
        href={href}
        onClick={onNavigate}
        aria-label={`View ${course.title} details`}
        className="absolute inset-0 z-10 rounded-3xl"
      />
      <div>
        {/* Top Row: Badges + Compact Compare Pill */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[#1f3fae]">
              {course.category || "Course"}
            </span>
            <span
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                isBundle
                  ? "border border-indigo-200/80 bg-white text-slate-800"
                  : "border border-slate-200/80 bg-slate-50 text-slate-600"
              }`}
            >
              {isBundle ? `Bundle · ${includes.length || 2}+` : "Single"}
            </span>
          </div>

          {onToggleCompare && (
            <button
              type="button"
              onClick={() => onToggleCompare(course)}
              disabled={!isCompared && compareDisabled}
              aria-pressed={isCompared}
              className={`relative z-20 inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition ${
                isCompared
                  ? "border-[#1f3fae] bg-[#1f3fae] text-white"
                  : compareDisabled
                    ? "cursor-not-allowed border-slate-200 bg-slate-50 text-slate-400"
                    : "border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:text-[#1f3fae]"
              }`}
            >
              <span
                className={`grid h-3.5 w-3.5 place-items-center rounded-sm border ${
                  isCompared
                    ? "border-white bg-white text-[#1f3fae]"
                    : "border-slate-300"
                }`}
              >
                {isCompared && <Check className="h-2.5 w-2.5 stroke-[3]" />}
              </span>
              Compare
            </button>
          )}
        </div>

        {/* Title */}
        <h3 className="mt-4 text-lg font-bold tracking-tight text-slate-900 transition group-hover:text-[#1f3fae] sm:text-xl">
          <a className="relative z-20" href={href} onClick={onNavigate}>{course.title}</a>
        </h3>

        {/* Meta Chips */}
        <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-indigo-600" />
            {course.duration || "6 Months"}
          </span>
          <span aria-hidden="true">•</span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-indigo-600" />
            {course.mode || "Offline"}
          </span>
        </div>

        {/* Description */}
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-600">
          {course.briefDescription ||
            (isBundle && includes.length > 0
              ? `Combined track covering ${includes.slice(0, 4).join(", ")}${includes.length > 4 ? " and more" : ""}.`
              : "Hands-on training, practical lab sessions, and career-focused guidance.")}
        </p>

        {/* Bundle Mini Preview or Tool Tags */}
        {isBundle && includes.length > 0 ? (
          <div className="mt-4 flex items-center gap-1.5 text-xs font-medium text-indigo-700">
            <Layers className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">Includes: {includes.join(", ")}</span>
          </div>
        ) : (
          tools.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {tools.slice(0, 3).map((tool) => (
                <span
                  key={tool}
                  className="rounded-lg border border-slate-200/80 bg-slate-50/90 px-2.5 py-1 text-[11px] font-medium text-slate-700"
                >
                  {tool}
                </span>
              ))}
            </div>
          )
        )}
      </div>

      {/* Footer Link */}
      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-xs font-medium text-slate-400">
          {course.level || "All Levels"}
        </span>
        <a
          href={href}
          onClick={onNavigate}
          className="relative z-20 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1f3fae] transition group-hover:gap-2"
        >
          View Details
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </article>
  );
}
