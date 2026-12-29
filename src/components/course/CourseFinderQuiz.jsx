import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  RotateCcw,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { coursesData } from "../../data/coursesData";

const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "When you open your laptop with zero goals, what grabs you first?",
    options: [
      {
        label: "Building screens, apps, or websites",
        tags: { web: 3, coding: 3, design: 1 },
        categories: ["Full Stack"],
      },
      {
        label: "Digging into numbers, charts, or patterns",
        tags: { data: 3, analytics: 3, finance: 1 },
        categories: ["Data & AI", "Accounts & Finance"],
      },
      {
        label: "Figuring out how systems break or stay safe",
        tags: { security: 3, networking: 2 },
        categories: ["Cyber Security", "Networking"],
      },
      {
        label: "Visuals, spaces, money, or business growth",
        tags: { design: 2, marketing: 2, finance: 2, fashion: 2, cad: 2 },
        categories: ["Digital Marketing", "CAD / BIM", "Accounts & Finance", "Fashion"],
      },
    ],
  },
  {
    id: 2,
    question: "How do you feel about writing code every day?",
    options: [
      {
        label: "Love it — give me logic and syntax",
        tags: { coding: 4, web: 1, data: 1 },
        categories: ["Full Stack", "Data & AI"],
      },
      {
        label: "Okay with light scripting or formulas",
        tags: { data: 2, analytics: 2, testing: 1 },
        categories: ["Data & AI", "Software Testing"],
      },
      {
        label: "Prefer terminals, configs, or security labs",
        tags: { networking: 3, security: 3, cloud: 2 },
        categories: ["Networking", "Cyber Security", "Cloud"],
      },
      {
        label: "Keep me no-code / visual / business-focused",
        tags: { "no-code": 4, design: 2, finance: 2, marketing: 2 },
        categories: ["Accounts & Finance", "Digital Marketing", "CAD / BIM", "Fashion"],
      },
    ],
  },
  {
    id: 3,
    question: "Pick the Akinator vibe that fits your dream workday:",
    options: [
      {
        label: "The Builder — shipping features users click",
        tags: { web: 3, coding: 2 },
        categories: ["Full Stack"],
      },
      {
        label: "The Detective — hunting threats & anomalies",
        tags: { security: 4, networking: 1 },
        categories: ["Cyber Security"],
      },
      {
        label: "The Strategist — predicting trends & AI",
        tags: { ai: 3, data: 3, analytics: 2 },
        categories: ["Data & AI"],
      },
      {
        label: "The Operator — running cloud, ERP, or campaigns",
        tags: { cloud: 2, sap: 3, marketing: 2, finance: 2 },
        categories: ["Cloud", "SAP", "Accounts & Finance", "Digital Marketing"],
      },
    ],
  },
  {
    id: 4,
    question: "What is your current starting point?",
    options: [
      {
        label: "Complete beginner / non-IT background",
        tags: { beginner: 4, "no-code": 1 },
        preferSingle: false,
      },
      {
        label: "CS / IT student wanting job-ready skills",
        tags: { coding: 2, web: 1, data: 1, security: 1 },
      },
      {
        label: "Commerce / Finance / Admin background",
        tags: { finance: 4, sap: 2, analytics: 1 },
        categories: ["Accounts & Finance", "SAP"],
      },
      {
        label: "Engineering / Architecture / Creative background",
        tags: { cad: 4, design: 3, fashion: 2 },
        categories: ["CAD / BIM", "Fashion"],
      },
    ],
  },
  {
    id: 5,
    question: "Which type of program sounds better for you?",
    options: [
      {
        label: "An all-in-one Bundle covering multiple skills",
        preferBundle: true,
        tags: { ai: 1 },
      },
      {
        label: "One focused Single course to start fast",
        preferSingle: true,
      },
      {
        label: "AI-infused modern stack",
        tags: { ai: 4, analytics: 1 },
        categories: ["Data & AI", "Cyber Security", "Cloud", "Digital Marketing", "Software Testing"],
      },
      {
        label: "Not sure — match me strictly by interest",
        tags: { beginner: 1 },
      },
    ],
  },
  {
    id: 6,
    question: "Which kind of project would you actually enjoy showing in an interview?",
    options: [
      {
        label: "A full web app or dashboard UI",
        tags: { web: 3, design: 2 },
        categories: ["Full Stack"],
      },
      {
        label: "An ML model, SQL report, or BI board",
        tags: { data: 3, ai: 2, analytics: 2 },
        categories: ["Data & AI"],
      },
      {
        label: "A network lab, pentest report, or cloud setup",
        tags: { security: 3, cloud: 3, networking: 2 },
        categories: ["Cyber Security", "Cloud", "Networking"],
      },
      {
        label: "Ad campaigns, CAD blueprints, tax filings, or lookbooks",
        tags: { marketing: 2, cad: 2, finance: 2, fashion: 2 },
        categories: ["Digital Marketing", "CAD / BIM", "Accounts & Finance", "Fashion"],
      },
    ],
  },
  {
    id: 7,
    question: "How do you like solving problems?",
    options: [
      {
        label: "Step-by-step architecture & debugging",
        tags: { coding: 2, testing: 2, web: 1 },
        categories: ["Full Stack", "Software Testing"],
      },
      {
        label: "Spotting edge cases & trying to break things",
        tags: { testing: 3, security: 3 },
        categories: ["Software Testing", "Cyber Security"],
      },
      {
        label: "Comparing metrics until the truth clicks",
        tags: { data: 3, finance: 2, analytics: 2 },
        categories: ["Data & AI", "Accounts & Finance"],
      },
      {
        label: "Client briefs, layouts, & structured processes",
        tags: { sap: 2, design: 2, marketing: 2, cad: 2 },
        categories: ["SAP", "CAD / BIM", "Digital Marketing"],
      },
    ],
  },
  {
    id: 8,
    question: "Which industry feels most exciting long-term?",
    options: [
      {
        label: "Product startups & software companies",
        tags: { web: 2, ai: 2, testing: 2 },
        categories: ["Full Stack", "Data & AI", "Software Testing"],
      },
      {
        label: "Enterprise IT, banks, & infra teams",
        tags: { security: 2, cloud: 3, networking: 2, sap: 2 },
        categories: ["Cyber Security", "Cloud", "Networking", "SAP"],
      },
      {
        label: "Brands, agencies, & e-commerce",
        tags: { marketing: 3, fashion: 2, analytics: 1 },
        categories: ["Digital Marketing", "Fashion"],
      },
      {
        label: "Construction, manufacturing, & corporate finance",
        tags: { cad: 3, finance: 3, sap: 1 },
        categories: ["CAD / BIM", "Accounts & Finance"],
      },
    ],
  },
  {
    id: 9,
    question: "If you had to pick one superpower to learn first:",
    options: [
      {
        label: "Automating workflows with AI & Python",
        tags: { ai: 3, coding: 2, data: 2 },
        categories: ["Data & AI"],
      },
      {
        label: "Locking down servers, apps, & cloud",
        tags: { security: 3, cloud: 2 },
        categories: ["Cyber Security", "Cloud"],
      },
      {
        label: "Turning ideas into live products",
        tags: { web: 3, design: 1 },
        categories: ["Full Stack"],
      },
      {
        label: "Mastering money, ERP, or visual craft",
        tags: { finance: 3, sap: 2, design: 2, fashion: 2 },
        categories: ["Accounts & Finance", "SAP", "Fashion", "CAD / BIM"],
      },
    ],
  },
  {
    id: 10,
    question: "What kind of learning pace suits you best in offline labs?",
    options: [
      {
        label: "Deep multi-module roadmap toward a big role",
        preferBundle: true,
        tags: { advanced: 1 },
      },
      {
        label: "Targeted skill sprint I can stack later",
        preferSingle: true,
        tags: { beginner: 1 },
      },
      {
        label: "Heavy hands-on verification & quality checks",
        tags: { testing: 3, security: 1 },
        categories: ["Software Testing", "Cyber Security"],
      },
      {
        label: "Visual + practical studio/desk assignments",
        tags: { design: 2, cad: 2, marketing: 2, finance: 1 },
        categories: ["CAD / BIM", "Fashion", "Digital Marketing", "Accounts & Finance"],
      },
    ],
  },
  {
    id: 11,
    question: "Final guess: what would make you proudest 6 months from now?",
    options: [
      {
        label: "Landing a developer or QA engineering role",
        tags: { web: 2, coding: 2, testing: 2 },
        categories: ["Full Stack", "Software Testing"],
      },
      {
        label: "Becoming an analyst, AI specialist, or finance pro",
        tags: { data: 2, ai: 2, finance: 2, sap: 1 },
        categories: ["Data & AI", "Accounts & Finance", "SAP"],
      },
      {
        label: "Defending networks or running cloud infra",
        tags: { security: 3, cloud: 2, networking: 2 },
        categories: ["Cyber Security", "Cloud", "Networking"],
      },
      {
        label: "Leading campaigns, CAD/BIM, or fashion work",
        tags: { marketing: 2, cad: 2, fashion: 3, design: 1 },
        categories: ["Digital Marketing", "CAD / BIM", "Fashion"],
      },
    ],
  },
];

function scoreCourses(answers, courses) {
  const tagTotals = {};
  const categoryTotals = {};
  let bundleBias = 0;
  let singleBias = 0;

  answers.forEach((option) => {
    if (!option) return;

    if (option.preferBundle) bundleBias += 4;
    if (option.preferSingle) singleBias += 4;

    if (option.tags) {
      Object.entries(option.tags).forEach(([tag, weight]) => {
        tagTotals[tag] = (tagTotals[tag] || 0) + weight;
      });
    }

    if (option.categories) {
      option.categories.forEach((cat) => {
        categoryTotals[cat] = (categoryTotals[cat] || 0) + 3;
      });
    }
  });

  const maxPossible = Math.max(
    1,
    Object.values(tagTotals).reduce((a, b) => a + b, 0) +
      Object.values(categoryTotals).reduce((a, b) => a + b, 0) +
      Math.max(bundleBias, singleBias)
  );

  return courses
    .map((course) => {
      let score = 0;
      const tags = Array.isArray(course.quizTags) ? course.quizTags : [];

      tags.forEach((tag) => {
        if (tagTotals[tag]) score += tagTotals[tag];
      });

      if (categoryTotals[course.category]) {
        score += categoryTotals[course.category];
      }

      if (course.type === "Bundle") score += bundleBias;
      if (course.type === "Single") score += singleBias;

      const matchPercent = Math.min(
        99,
        Math.max(35, Math.round((score / maxPossible) * 100))
      );

      return { course, score, matchPercent };
    })
    .sort((a, b) => b.score - a.score);
}

export default function CourseFinderQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(() =>
    Array(QUIZ_QUESTIONS.length).fill(null)
  );
  const [finished, setFinished] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[step];
  const progress = finished
    ? 100
    : Math.round(((step + (answers[step] ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100);

  const recommendations = useMemo(() => {
    if (!finished) return [];
    return scoreCourses(answers, coursesData).slice(0, 4);
  }, [answers, finished]);

  const handleSelectOption = (option) => {
    const next = [...answers];
    next[step] = option;
    setAnswers(next);

    if (step < QUIZ_QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      setFinished(true);
    }
  };

  const handleReset = () => {
    setAnswers(Array(QUIZ_QUESTIONS.length).fill(null));
    setStep(0);
    setFinished(false);
  };

  return (
    <main className="relative mx-auto min-h-[75vh] w-[92%] py-12 text-slate-900 lg:w-[82%] lg:py-16">
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-white/85 px-4 py-1 text-xs font-bold tracking-wider text-[#1f3fae] uppercase">
          <Sparkles className="h-3.5 w-3.5" />
          Akinator-Style Course Matcher
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
          Find Your Best-Fit Course
        </h1>
        <p className="mt-2.5 text-sm text-slate-600 sm:text-base">
          Answer 11 quick questions about your habits and interests — we&apos;ll
          score NetTech India&apos;s catalog for you.
        </p>
      </div>

      {/* Progress Bar */}
      <div className="mx-auto mt-8 max-w-2xl">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
          <span>
            {finished
              ? "Matches ready"
              : `Question ${step + 1} of ${QUIZ_QUESTIONS.length}`}
          </span>
          <span>{progress}%</span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-indigo-100">
          <div
            className="h-full rounded-full bg-[#1f3fae] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {!finished ? (
        <section className="mx-auto mt-8 max-w-2xl rounded-3xl border border-indigo-100 bg-white/95 p-6 shadow-[0_14px_40px_rgba(31,63,174,0.08)] sm:p-9">
          <p className="text-xs font-bold tracking-wider text-indigo-600 uppercase">
            Clue #{step + 1}
          </p>
          <h2 className="mt-2 text-xl font-bold text-slate-900 sm:text-2xl">
            {currentQuestion.question}
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {currentQuestion.options.map((option) => {
              const isSelected = answers[step]?.label === option.label;
              return (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => handleSelectOption(option)}
                  className={`group flex items-center justify-between rounded-2xl border p-4 text-left text-sm font-semibold transition ${
                    isSelected
                      ? "border-[#1f3fae] bg-indigo-50 text-[#1f3fae]"
                      : "border-slate-200 bg-white text-slate-800 hover:border-[#1f3fae] hover:bg-indigo-50/50"
                  }`}
                >
                  <span className="pr-3 leading-snug">{option.label}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-[#1f3fae]" />
                </button>
              );
            })}
          </div>

          <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 disabled:cursor-not-allowed disabled:opacity-40 hover:text-[#1f3fae]"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Restart
            </button>
          </div>
        </section>
      ) : (
        <section className="mx-auto mt-8 max-w-4xl space-y-6">
          {/* Top Pick Banner */}
          {recommendations[0] && (
            <div className="rounded-3xl border border-indigo-200 bg-white/95 p-6 shadow-md sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1f3fae] px-3.5 py-1 text-xs font-bold text-white">
                  <Award className="h-3.5 w-3.5" />
                  #1 Match · {recommendations[0].matchPercent}% Fit
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  {recommendations[0].course.category} ·{" "}
                  {recommendations[0].course.type} ·{" "}
                  {recommendations[0].course.duration}
                </span>
              </div>

              <h2 className="mt-4 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                {recommendations[0].course.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                {recommendations[0].course.briefDescription ||
                  `Based on your answers, ${recommendations[0].course.title} aligns closest with your preferred work style and pace.`}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`/courses/${encodeURIComponent(recommendations[0].course.slug)}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#1f3fae] px-6 py-3 text-sm font-semibold text-white hover:bg-[#182f85]"
                >
                  View Course Details <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={`/contact?course=${encodeURIComponent(recommendations[0].course.slug)}`}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 hover:border-[#1f3fae] hover:text-[#1f3fae]"
                >
                  Book Counseling
                </a>
              </div>
            </div>
          )}

          {/* Runner-Up Matches */}
          <div>
            <h3 className="text-lg font-extrabold text-slate-900">
              Other Strong Alternatives
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-3">
              {recommendations.slice(1).map(({ course, matchPercent }) => (
                <div
                  key={course.slug}
                  className="flex flex-col justify-between rounded-2xl border border-indigo-100 bg-white/95 p-5 shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-[#1f3fae]">
                        {matchPercent}% Match
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500">
                        {course.type}
                      </span>
                    </div>
                    <h4 className="mt-3 text-base font-bold text-slate-900">
                      {course.title}
                    </h4>
                    <p className="mt-1 text-xs text-slate-500">
                      {course.category} · {course.duration}
                    </p>
                  </div>

                  <a
                    href={`/courses/${encodeURIComponent(course.slug)}`}
                    className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#1f3fae] hover:underline"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Explore Track →
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:border-indigo-300"
            >
              <RotateCcw className="h-4 w-4" />
              Take Quiz Again
            </button>
            <a
              href="/courses"
              className="text-sm font-semibold text-[#1f3fae] hover:underline"
            >
              Browse All Courses →
            </a>
          </div>
        </section>
      )}
    </main>
  );
}