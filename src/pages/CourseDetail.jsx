import { ArrowLeft, CheckCircle2, Clock, MapPin } from "lucide-react";
import { coursesData } from "../data/courseData";

export default function CourseDetail({ slug }) {
  const course = coursesData.find((c) => c.slug === slug);
  if (!course) {
    const requestedTitle = slug
      .split("-")
      .filter(Boolean)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

    return (
      <main className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-3xl font-bold text-slate-900">{requestedTitle || "Course Details"}</h1>
        <p className="mt-2 text-slate-600">
          Course details for this program are being prepared. Contact us and our team can share the syllabus and duration.
        </p>
        <a
          href="/contact"
          className="mt-6 inline-flex items-center rounded-full bg-[#1f3fae] px-6 py-3 text-sm font-medium text-white hover:bg-[#182f85]"
        >
          Enquire About This Course
        </a>
        <br />
        <a
          href="/courses"
          className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-indigo-700 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Courses
        </a>
      </main>
    );
  }

  return (
    <main className="relative w-full bg-gradient-to-b from-[#f4f6ff] via-[#fafbff] to-[#eef1fc] py-14 text-slate-900 lg:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-indigo-700 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> All Courses
        </a>

        {/* Header Card */}
        <div className="mt-6 rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-sm sm:p-10">
          <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
            {course.category}
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            {course.title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {course.summary}
          </p>

          <div className="mt-6 flex flex-wrap gap-4 text-xs font-medium text-slate-700 sm:text-sm">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5">
              <Clock className="h-4 w-4 text-indigo-600" /> {course.duration}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5">
              <MapPin className="h-4 w-4 text-indigo-600" /> {course.mode}
            </span>
          </div>

          <a
            href="/contact"
            className="mt-7 inline-block rounded-full bg-[#1f3fae] px-6 py-3 text-sm font-semibold text-white hover:bg-[#182f85]"
          >
            Enquire About This Course →
          </a>
        </div>

        {/* Syllabus */}
        <div className="mt-8 rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-slate-900">What You&apos;ll Learn</h2>
          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {course.syllabus.map((topic) => (
              <li
                key={topic}
                className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-sm text-slate-700"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-indigo-600" />
                {topic}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
