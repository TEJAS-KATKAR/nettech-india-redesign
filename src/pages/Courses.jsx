import { useLayoutEffect, useMemo, useState } from "react";
import { ArrowRight, Layers, Search, Sparkles, X } from "lucide-react";
import CourseCard from "../components/course/CourseCard.jsx";
import { CATEGORIES, coursesData } from "../data/coursesData";

export default function Courses() {
  const savedState = useMemo(() => {
    try {
      return JSON.parse(sessionStorage.getItem("course-list-return") || "null");
    } catch {
      return null;
    }
  }, []);
  const [searchQuery, setSearchQuery] = useState(savedState?.searchQuery || "");
  const [activeCategory, setActiveCategory] = useState(savedState?.activeCategory || "All");
  const [typeFilter, setTypeFilter] = useState(savedState?.typeFilter || "All");
  const [visibleCount, setVisibleCount] = useState(savedState?.visibleCount || 12);
  const [selectedSlugs, setSelectedSlugs] = useState([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const matches = coursesData.filter((course) => {
      const matchesCategory =
        activeCategory === "All" || course.category === activeCategory;
      const matchesType =
        typeFilter === "All" || course.type === typeFilter;

      if (!matchesCategory || !matchesType) return false;
      if (!q) return true;

      const haystack = [
        course.title,
        course.category,
        course.type,
        course.briefDescription,
        ...(course.tools || []),
        ...(course.includes || []),
        ...(course.careerRoles || []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const searchTerms = q.split(/\s+/).filter(Boolean);
      return searchTerms.every((term) => haystack.includes(term));
    });

    if (!q) return matches;
    return matches.sort((a, b) => {
      const titleMatch = (course) => {
        const title = course.title.toLowerCase();
        return title === q ? 0 : title.startsWith(q) ? 1 : title.includes(q) ? 2 : 3;
      };
      return titleMatch(a) - titleMatch(b);
    });
  }, [searchQuery, activeCategory, typeFilter]);

  const visibleCourses = filteredCourses.slice(0, visibleCount);

  useLayoutEffect(() => {
    if (!savedState) return;
    window.scrollTo(0, savedState.scrollY || 0);
    sessionStorage.removeItem("course-list-return");
  }, [savedState]);

  const rememberCourseList = () => {
    sessionStorage.setItem("course-list-return", JSON.stringify({
      searchQuery,
      activeCategory,
      typeFilter,
      visibleCount,
      scrollY: window.scrollY,
    }));
  };

  const selectedCourses = useMemo(
    () => coursesData.filter((c) => selectedSlugs.includes(c.slug)),
    [selectedSlugs]
  );

  const handleToggleCompare = (course) => {
    setSelectedSlugs((prev) => {
      if (prev.includes(course.slug)) {
        return prev.filter((s) => s !== course.slug);
      }
      if (prev.length >= 3) return prev; // Max 3 courses
      return [...prev, course.slug];
    });
  };

  return (
    <main className="relative min-h-screen w-full pb-28 text-slate-900">
      {/* Subtle Background Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(31,63,174,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(31,63,174,0.04)_1px,transparent_1px)] bg-[size:64px_64px]"
      />

      <section className="relative mx-auto w-[92%] pt-12 lg:w-[88%] lg:pt-16">
        {/* Hero Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-indigo-200/80 bg-white/80 px-4 py-1 text-[11px] font-bold tracking-widest text-slate-600 uppercase shadow-xs">
            Accredited Training Programs
          </span>

          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Explore Our{" "}
            <span className="mobile-solid-outline text-transparent [-webkit-text-stroke:1.5px_#334155]">
              Courses
            </span>
          </h1>

          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Industry-aligned tech certifications, real-world projects, and
            dedicated placement assistance.
          </p>
        </div>

        {/* Search Bar + Quiz CTA */}
        <div className="mx-auto mt-8 flex max-w-3xl flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search courses, skills, or tools..."
              className="w-full rounded-full border border-slate-200/90 bg-white/95 py-3 pl-11 pr-10 text-sm text-slate-800 shadow-xs outline-none transition placeholder:text-slate-400 focus:border-[#1f3fae] focus:ring-2 focus:ring-[#1f3fae]/15"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <a
            href="/quiz"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-indigo-200 bg-white/95 px-5 py-3 text-sm font-semibold text-[#1f3fae] shadow-xs transition hover:border-[#1f3fae] hover:bg-indigo-50/70"
          >
            <Sparkles className="h-4 w-4" />
            Take Course Finder Quiz
          </a>
        </div>

        {/* Category Filter Pills */}
        <div className="mx-auto mt-6 flex max-w-5xl flex-nowrap items-center justify-start gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:justify-center sm:overflow-visible">
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? "bg-[#1f3fae] text-white shadow-sm"
                    : "border border-slate-200/80 bg-white/80 text-slate-700 hover:border-indigo-300 hover:text-[#1f3fae]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Results Bar + Bundle/Single Toggle */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-medium text-slate-600">
            Showing{" "}
            <span className="font-bold text-slate-900">
              {visibleCourses.length} of {filteredCourses.length}
            </span>{" "}
            {filteredCourses.length === 1 ? "course" : "courses"}
            {activeCategory !== "All" && (
              <>
                {" "}
                in <span className="text-[#1f3fae]">{activeCategory}</span>
              </>
            )}
          </p>

          <div className="inline-flex rounded-full border border-slate-200 bg-white/90 p-1 text-xs font-semibold">
            {["All", "Bundle", "Single"].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setTypeFilter(type)}
                className={`rounded-full px-3.5 py-1 transition ${
                  typeFilter === type
                    ? "bg-[#1f3fae] text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {type === "All" ? "All Types" : `${type}s`}
              </button>
            ))}
          </div>
        </div>

        {/* 3-Column Course Grid */}
        {filteredCourses.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleCourses.map((course) => (
              <CourseCard
                key={course.slug}
                course={course}
                isCompared={selectedSlugs.includes(course.slug)}
                compareDisabled={selectedSlugs.length >= 3}
                onToggleCompare={handleToggleCompare}
                onNavigate={rememberCourseList}
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-white/80 p-12 text-center">
            <Layers className="mx-auto h-8 w-8 text-slate-400" />
            <h2 className="mt-3 text-lg font-bold text-slate-900">
              No courses match your search
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Try a different keyword or reset your filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All");
                setTypeFilter("All");
              }}
              className="mt-5 rounded-full bg-[#1f3fae] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#182f85]"
            >
              Reset Filters
            </button>
          </div>
        )}

        {visibleCourses.length < filteredCourses.length && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((count) => count + 12)}
              className="rounded-full bg-[#1f3fae] px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#182f85]"
            >
              Load More Courses
            </button>
          </div>
        )}
      </section>

      {/* Floating Bottom Compare Pill Bar */}
      {selectedCourses.length > 0 && (
        <div className="fixed inset-x-0 bottom-5 z-40 flex justify-center px-4">
          <div className="flex max-w-full flex-wrap items-center justify-center gap-3 rounded-full border border-indigo-400/40 bg-[#1e2444]/95 px-5 py-3 text-white shadow-[0_14px_38px_rgba(15,23,42,0.35)] backdrop-blur-md">
            <span className="text-xs font-semibold sm:text-sm">
              {selectedCourses.length} course
              {selectedCourses.length > 1 ? "s" : ""} selected
            </span>

            <button
              type="button"
              onClick={() => setCompareOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#1f3fae] transition hover:bg-indigo-50"
            >
              Compare Now
              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            <div className="hidden items-center gap-1.5 md:flex">
              {selectedCourses.map((c) => (
                <span
                  key={c.slug}
                  className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium text-indigo-100"
                >
                  {c.title}
                  <button
                    type="button"
                    onClick={() => handleToggleCompare(c)}
                    aria-label={`Remove ${c.title} from compare`}
                    className="rounded-full p-0.5 hover:bg-white/20"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setSelectedSlugs([])}
              className="text-xs font-medium text-indigo-200 underline-offset-2 hover:text-white hover:underline"
            >
              Clear
            </button>
          </div>
        </div>
      )}

      {/* Side-by-Side Compare Modal */}
      {compareOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm"
          onClick={() => setCompareOpen(false)}
        >
          <div
            className="max-h-[85vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-indigo-100 bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-bold tracking-wider text-indigo-700 uppercase">
                  Side-by-Side Comparison
                </p>
                <h2 className="mt-0.5 text-2xl font-extrabold text-slate-900">
                  Compare Selected Courses
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCompareOpen(false)}
                aria-label="Close comparison modal"
                className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-slate-600 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 overflow-x-auto [scrollbar-width:thin] [scrollbar-color:rgba(99,102,241,0.35)_transparent] [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-indigo-300/70 [&::-webkit-scrollbar-track]:bg-transparent">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="w-36 py-3 pr-4 text-xs font-bold tracking-wider text-slate-400 uppercase">
                      Feature
                    </th>
                    {selectedCourses.map((c) => (
                      <th key={c.slug} className="px-4 py-3 align-top">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="text-[11px] font-semibold text-[#1f3fae]">
                              {c.category}
                            </span>
                            <div className="mt-0.5 text-base font-bold text-slate-900">
                              {c.title}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleToggleCompare(c)}
                            aria-label={`Remove ${c.title}`}
                            className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="py-3.5 pr-4 font-semibold text-slate-500">
                      Type
                    </td>
                    {selectedCourses.map((c) => (
                      <td key={c.slug} className="px-4 py-3.5 text-slate-800">
                        {c.type || "Single"}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-semibold text-slate-500">
                      Duration
                    </td>
                    {selectedCourses.map((c) => (
                      <td key={c.slug} className="px-4 py-3.5 text-slate-800">
                        {c.duration || "6 Months"}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-semibold text-slate-500">
                      Mode
                    </td>
                    {selectedCourses.map((c) => (
                      <td key={c.slug} className="px-4 py-3.5 text-slate-800">
                        {c.mode || "Offline"}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-semibold text-slate-500">
                      Level
                    </td>
                    {selectedCourses.map((c) => (
                      <td key={c.slug} className="px-4 py-3.5 text-slate-800">
                        {c.level || "All Levels"}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-semibold text-slate-500">
                      Tools
                    </td>
                    {selectedCourses.map((c) => (
                      <td key={c.slug} className="px-4 py-3.5">
                        <div className="flex flex-wrap gap-1.5">
                          {(c.tools || []).length > 0 ? (
                            c.tools.slice(0, 5).map((tool) => (
                              <span
                                key={tool}
                                className="rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-medium text-[#1f3fae]"
                              >
                                {tool}
                              </span>
                            ))
                          ) : (
                            <span className="text-xs text-slate-400">—</span>
                          )}
                        </div>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 pr-4 font-semibold text-slate-500">
                      Includes
                    </td>
                    {selectedCourses.map((c) => (
                      <td key={c.slug} className="px-4 py-3.5 text-xs text-slate-700">
                        {(c.includes || []).join(", ") || "—"}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-4 pr-4 font-semibold text-slate-500">
                      Action
                    </td>
                    {selectedCourses.map((c) => (
                      <td key={c.slug} className="px-4 py-4">
                        <a
                          href={`/courses/${encodeURIComponent(c.slug)}`}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#1f3fae] px-4 py-2 text-xs font-semibold text-white hover:bg-[#182f85]"
                        >
                          View Details →
                        </a>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
