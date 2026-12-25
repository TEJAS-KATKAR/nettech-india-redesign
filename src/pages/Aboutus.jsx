import React from "react";
import {
  Award,
  Briefcase,
  Building2,
  CheckCircle2,
  Code2,
  Compass,
  Globe,
  Layers,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
  ArrowRight,
  Image as ImageIcon,
} from "lucide-react";

const STATS = [
  { value: "80,000+", label: "Certified Students", icon: Users },
  { value: "4,000+", label: "Placement Partners", icon: Briefcase },
  { value: "15+ Years", label: "Training Experience", icon: Award },
  { value: "7 Centres", label: "Mumbai, Navi Mumbai & Thane", icon: MapPin },
];

const CENTRES = [
  "Thane",
  "Andheri",
  "Nerul",
  "Kalyan",
  "Dadar",
  "Borivali",
  "Ghatkopar",
];

const WHY_CHOOSE_POINTS = [
  {
    title: "Skill India Recognized",
    desc: "Nationally recognized certifications validating your skills across IT and non-IT industries.",
    icon: ShieldCheck,
  },
  {
    title: "Global Certifications",
    desc: "Credentials from IBM, Microsoft, Google, and NASSCOM for international employability.",
    icon: Globe,
  },
  {
    title: "Practical-First Learning",
    desc: "Real-world projects, mock interviews, and hands-on lab sessions led by industry experts.",
    icon: Layers,
  },
  {
    title: "100% Placement Support",
    desc: "Resume building, aptitude training, group discussions, and direct access to hiring partners.",
    icon: Briefcase,
  },
];

const IT_COURSES = [
  "Cloud Computing (AWS, Azure, GCP)",
  "Cybersecurity",
  "Networking (CCNA, CCNP, CCIE)",
  "Data Science & Analytics",
  "Web & Software Development",
];

const NON_IT_COURSES = [
  "Fashion Design",
  "Graphic Design",
  "Accounts & Finance",
  "Web Designing",
  "CAD / CAM / CAE",
];

// Zig-zag sections: alternating text/image sides even on mobile
const ZIGZAG_SECTIONS = [
  {
    id: "events",
    badge: "Campus Life",
    title: "Events",
    label: "Events Img",
    // false = text on left, image on right
    reverse: false,
    paragraphs: [
      "NetTech India regularly conducts various events in the organisation for employees and students—including festival and birthday celebrations, sports, seminars, workshops, placement training, and placement drives.",
      "The objective is to take a break from the daily routine and give exposure to the hidden talent in students and employees.",
    ],
    tags: ["Seminars", "Workshops", "Placement Drives", "Celebrations"],
  },
  {
    id: "placed-students",
    badge: "Career Outcomes",
    title: "Placed Students",
    label: "Placed Students Img",
    // true = image on left, text on right
    reverse: true,
    paragraphs: [
      "With 80,000+ students trained and 4,000+ hiring partners, our dedicated placement team provides end-to-end support—from resume building and technical mock interviews to group discussions and personality development.",
      "Our graduates have secured roles in startups, mid-sized companies, and top MNCs across IT and non-IT industries. At NetTech India, we don’t just train—you learn, grow, and get hired.",
    ],
    tags: ["80,000+ Trained", "4,000+ Hiring Partners", "Mock Interviews"],
  },
  {
    id: "infrastructure",
    badge: "Modern Facilities",
    title: "Infrastructure",
    label: "Infrastructure Img",
    // false = text on left, image on right
    reverse: false,
    paragraphs: [
      "Our centres in Thane, Andheri, Nerul, Kalyan, Dadar, Borivali, and Ghatkopar offer a modern, tech-enabled learning environment built for seamless practical training.",
      "Each centre features spacious classrooms, high-speed internet, updated computer systems, and LED screens to support both hands-on labs and virtual sessions.",
    ],
    tags: ["Updated Systems", "High-Speed Internet", "LED Classrooms"],
  },
];

export default function About() {
  return (
    <main className="relative w-full overflow-hidden  text-slate-900">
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
            1. HERO / ABOUT NETTECH INDIA
        ============================================================ */}
        <section className="mx-auto max-w-4xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-white/80 px-4 py-1.5 text-xs font-semibold tracking-wider text-indigo-700 uppercase shadow-sm backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5" />
            About NetTech India
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Empowering Careers with{" "}
            <span className="text-outline-blue block sm:inline">
              Practical Skills
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            NetTech India is a leading IT and non-IT training institute dedicated
            to delivering career-focused education through hands-on learning,
            experienced industry trainers, real-world projects, and 100%
            placement assistance across Mumbai, Navi Mumbai, and Thane.
          </p>

          {/* Centre pills */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {CENTRES.map((city) => (
              <span
                key={city}
                className="inline-flex items-center gap-1 rounded-full border border-slate-200/90 bg-white/85 px-3 py-1 text-xs font-medium text-slate-700 shadow-xs"
              >
                <MapPin className="h-3 w-3 text-indigo-600" />
                {city}
              </span>
            ))}
          </div>
        </section>

        {/* Stats Strip */}
        <section className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex flex-col items-center rounded-2xl border border-slate-200/80 bg-white/85 p-4 text-center shadow-[0_8px_24px_rgba(30,41,59,0.04)] backdrop-blur-md sm:p-6"
              >
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-xs font-medium text-slate-500 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </section>

        {/* Overview Split Card */}
        <section className="mt-10 grid grid-cols-1 gap-4 rounded-3xl border border-slate-200/80 bg-white/85 p-5 shadow-[0_12px_36px_rgba(30,41,59,0.05)] backdrop-blur-md sm:p-8 lg:grid-cols-3 lg:gap-8">
          <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
            We are committed to quality education, practical learning, and
            career-focused training through state-of-the-art facilities that
            create a modern, tech-enabled environment for interactive and
            effective learning.
          </p>
          <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
            Training is delivered by experienced industry professionals who
            combine theory with real-world projects and mock interviews—helping
            both beginners and upskillers build confidence and technical
            expertise.
          </p>
          <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
            With flexible offline learning and 100% placement assistance, we
            help students secure rewarding roles in mid-sized companies and
            multinational corporations across Mumbai, Navi Mumbai, and Thane.
          </p>
        </section>

        {/* ============================================================
            2. WHY CHOOSE US
        ============================================================ */}
        <section className="mt-16 lg:mt-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-slate-500 uppercase">
              Why Choose Us
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Recognized &{" "}
              <span className="text-outline-blue">Industry-Ready</span>
            </h2>
            <p className="mt-3 text-xs text-slate-600 sm:text-sm">
              Recognized by Skill India with globally valued certifications from{" "}
              <span className="font-semibold text-slate-800">
                IBM, Microsoft, Google, and NASSCOM
              </span>
              .
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_POINTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600/10 text-indigo-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 sm:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ============================================================
            3. OUR COURSES (IT & NON-IT)
        ============================================================ */}
        <section className="mt-16 lg:mt-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-slate-500 uppercase">
              Our Courses
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              IT & <span className="text-outline-blue">Non-IT Tracks</span>
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* IT Card */}
            <div className="rounded-3xl border border-indigo-200/70 bg-white/90 p-6 shadow-xs backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-700 text-white">
                  <Code2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 sm:text-lg">
                    IT Certification Courses
                  </h3>
                  <p className="text-xs text-slate-500">
                    Job-oriented tech tracks with hands-on labs
                  </p>
                </div>
              </div>
              <ul className="mt-5 space-y-2.5">
                {IT_COURSES.map((course) => (
                  <li
                    key={course}
                    className="flex items-center gap-2.5 text-xs font-medium text-slate-700 sm:text-sm"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-indigo-600" />
                    {course}
                  </li>
                ))}
              </ul>
            </div>

            {/* Non-IT Card */}
            <div className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-xs backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
                  <Compass className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 sm:text-lg">
                    Non-IT & Design Courses
                  </h3>
                  <p className="text-xs text-slate-500">
                    Creative, finance, and engineering pathways
                  </p>
                </div>
              </div>
              <ul className="mt-5 space-y-2.5">
                {NON_IT_COURSES.map((course) => (
                  <li
                    key={course}
                    className="flex items-center gap-2.5 text-xs font-medium text-slate-700 sm:text-sm"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-slate-700" />
                    {course}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ============================================================
            4. ZIG-ZAG SECTIONS (Stay side-by-side even on phones!)
               - Events: Text Left | Image Right
               - Placed Students: Image Left | Text Right
               - Infrastructure: Text Left | Image Right
        ============================================================ */}
        <section className="mt-16 space-y-6 sm:space-y-10 lg:mt-24">
          {ZIGZAG_SECTIONS.map((sec) => (
            <div
              key={sec.id}
              className={`flex flex-row items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/90 p-3.5 shadow-[0_10px_30px_rgba(30,41,59,0.05)] backdrop-blur-md sm:gap-8 sm:rounded-3xl sm:p-7 lg:p-9 ${
                sec.reverse ? "flex-row-reverse" : ""
              }`}
            >
              {/* Text Column */}
              <div className="min-w-0 flex-1">
                <span className="inline-block rounded-full bg-indigo-50 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-indigo-700 uppercase sm:px-3 sm:py-1 sm:text-xs">
                  {sec.badge}
                </span>

                <h2 className="mt-1.5 text-base font-extrabold tracking-tight text-slate-900 sm:mt-2 sm:text-3xl">
                  {sec.title}
                </h2>

                <div className="mt-1.5 space-y-2 sm:mt-3 sm:space-y-3">
                  {sec.paragraphs.map((text, idx) => (
                    <p
                      key={idx}
                      className="text-[11px] leading-snug text-slate-600 sm:text-sm sm:leading-relaxed lg:text-[15px]"
                    >
                      {text}
                    </p>
                  ))}
                </div>

                {/* Compact Tags */}
                <div className="mt-2.5 flex flex-wrap gap-1.5 sm:mt-4 sm:gap-2">
                  {sec.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-medium text-slate-600 sm:px-3 sm:py-1 sm:text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Placeholder Image Column — stays compact on mobile, larger on desktop */}
              <div className="w-[38%] shrink-0 sm:w-[42%] lg:w-[44%]">
                <div className="relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-indigo-200 bg-gradient-to-br from-indigo-50 via-white to-slate-100 p-2 text-center shadow-inner sm:aspect-[16/10] sm:rounded-2xl sm:p-6">
                  <div className="mb-1.5 flex h-8 w-8 items-center justify-center rounded-lg bg-white text-indigo-600 shadow-xs sm:mb-2 sm:h-12 sm:w-12 sm:rounded-xl">
                    <ImageIcon className="h-4 w-4 sm:h-6 sm:w-6" />
                  </div>
                  <p className="text-[10px] font-bold text-slate-800 sm:text-sm">
                    {sec.label}
                  </p>
                  <p className="mt-0.5 hidden text-xs text-slate-500 sm:block">
                    Replace with your image
                  </p>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* ============================================================
            5. BOTTOM CTA BAR
        ============================================================ */}
        <section className="mt-16 flex flex-col items-center justify-between gap-4 rounded-3xl border border-indigo-200/70 bg-white/85 px-6 py-7 text-center shadow-[0_12px_36px_rgba(30,41,59,0.06)] backdrop-blur-md sm:flex-row sm:px-10 sm:text-left">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 sm:text-xl">
              Ready to build your career with NetTech India?
            </h3>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">
              Explore our IT & non-IT programs or visit your nearest centre.
            </p>
          </div>
          <a
            href="/courses"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-indigo-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-800"
          >
            Explore Courses
            <ArrowRight className="h-4 w-4" />
          </a>
        </section>
      </div>
    </main>
  );
}