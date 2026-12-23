import React from 'react'
import {Play} from 'lucide-react'

const tracks = [
  { name: 'Cloud Architecture', tag: 'AWS • Azure', color: 'bg-blue-50 text-blue-700', icon: <path d="M7 18h10a4 4 0 000-8 6 6 0 00-11.5 1.5A3.3 3.3 0 007 18z" /> },
  { name: 'AI & Machine Learning', tag: 'Python • PyTorch', color: 'bg-violet-50 text-violet-700', icon: <path d="M12 4v16M12 6a3 3 0 00-6 1 3 3 0 00-1 5 3 3 0 002 5 3 3 0 005 1M12 6a3 3 0 016 1 3 3 0 011 5 3 3 0 01-2 5 3 3 0 01-5 1" /> },
  { name: 'Full-Stack Development', tag: 'React • Node', color: 'bg-cyan-50 text-cyan-700', icon: <path d="M3 5h18v14H3zM3 9h18M7 13l2 2-2 2M12 17h4" /> },
]

const stats = [
  { value: '4000+', label: 'Hiring Companies', color: 'text-blue-700', icon: <path d="M2 9l10-5 10 5-10 5-10-5zM6 11v5c3 3 9 3 12 0v-5M22 9v6" /> },
  { value: '80K+', label: 'Certified Students', color: 'text-violet-600', icon: <path d="M9 11a4 4 0 100-8 4 4 0 000 8zM2 21v-2a5 5 0 015-5h4a5 5 0 015 5v2zM16 3a4 4 0 010 8M18 14a5 5 0 014 5v2h-3" /> },
  { value: '100%', label: 'Placement Assistance', color: 'text-amber-500', icon: <path d="M7 3h10v6a5 5 0 01-10 0zM7 5H3v2a4 4 0 004 4M17 5h4v2a4 4 0 01-4 4M12 14v4M8 21h8l-1-3H9z" /> },
  { value: '200+', label: 'Technologies', color: 'text-teal-600', icon: <path d="M12 15a3 3 0 100-6 3 3 0 000 6zM10 2h4l.5 3 2 1 3-1 2 3.500-2.500 2v3l2.500 2-2 3.500-3-1-2 1-.5 3h-4l-.5-3-2-1-3 1-2-3.500 2.500-2v-3l-2.500-2 2-3.500 3 1 2-1z" /> },
]

const Icon = ({ children, className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
)

const HeroBanner = () => {
  return (
    <div className="relative isolate">
    {/* Background gradient */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 -top-[76px] -z-10 lg:-top-[88px] 2xl:-top-24 min-[1800px]:-top-[110px]"
      style={{
        background: `
          radial-gradient(60% 55% at 0% 0%, #dbe4ff 0%, transparent 100%),
          radial-gradient(50% 60% at 100% 30%, #d9f2fb 0%, transparent 100%),
          radial-gradient(55% 50% at 75% 100%, #e9e3ff 0%, transparent 100%),
          #f8faff
        `,
      }}
    />
    <section className="mx-auto w-[92%] pb-8 pt-10 text-slate-900 lg:w-[85%] lg:pt-[clamp(2.5rem,5vw,7rem)]">
      <div className="grid gap-10 lg:grid-cols-[1.45fr_1fr]">
        {/* Left */}
        <div>
          <div className=" flex items-center gap-3 text-xs font-medium tracking-wider text-slate-500 sm:text-[12px]">
            <span className="h-px w-6 bg-slate-400" />
            BUILD <span>•</span> LEARN <span>•</span> GROW
          </div>

          <p className="mt-2 text-[clamp(4rem,6.4vw,10.5rem)] font-extrabold leading-none tracking-tight">
            Net<span className="text-transparent [-webkit-text-stroke:2px_#2545c4]">Tech</span>
          </p>

          <h1 className="mt-5 text-[clamp(1.75rem,2.6vw,4.25rem)] font-semibold leading-tight">
            IT Training Institute in Mumbai with{' '}
            <span className="block font-medium text-indigo-500">
              <b>100%</b> Job-Oriented Courses
            </span>
          </h1>

          <p className="mt-5 max-w-[46vw] text-[clamp(0.95rem,1.18vw,1.9rem)] leading-relaxed text-slate-600 max-lg:max-w-xl">
            Build real-world technical skills with expert trainers having 5+ years of industry experience at
            NetTech India. Learn through practical sessions, hands-on projects, and industry-aligned programs
            designed for today's job market.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3 text-xs text-slate-600 sm:text-sm">
            <span className="flex items-center gap-2">
              <img src="/skill-india.png" alt="" className="h-7 w-auto" />
              RECOGNIZED BY SKILL INDIA
            </span>
            <span className="flex items-center gap-2">
              <img src="/nasscom.png" alt="" className="h-5 w-auto" />
              NASSCOM ASSOCIATE PARTNER
            </span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a href="#" className="rounded-full bg-slate-900 px-8 py-4 text-sm font-medium text-white hover:bg-slate-700">
              Explore Courses →
            </a>
            <button
                type="button"
                className="flex cursor-pointer items-center gap-2.5 rounded-full border border-blue-700 px-7 py-4 text-sm font-medium text-blue-700 transition hover:bg-blue-50"
                >
                <Play className="h-4 w-4 fill-blue-700" />
                <span>Watch Video</span>
            </button>

          </div>
        </div>

        {/* Right */}
        <div className="flex flex-col">
          <div className="w-full rounded-2xl border border-indigo-100 bg-white/70 p-4 shadow-lg shadow-indigo-900/5 backdrop-blur lg:ml-auto lg:w-[86%]">
            <h2 className="mb-3 text-sm font-medium text-slate-500">POPULAR COURSE TRACKS</h2>
            <ul className="space-y-2.5">
              {tracks.map((t) => (
                <li key={t.name} className="flex items-center gap-3 rounded-xl border border-indigo-50 bg-white p-3 shadow-sm">
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${t.color}`}>
                    <Icon className="h-5 w-5">{t.icon}</Icon>
                  </span>
                  <span className="text-sm font-medium">{t.name}</span>
                  <span className={`ml-auto whitespace-nowrap rounded-full px-2.5 py-1 text-xs ${t.color}`}>{t.tag}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 flex w-fit items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-5 py-3 text-xs font-medium text-blue-900 shadow-md sm:text-sm">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500" />
            LIVE COHORT — ENROLLING FOR NEXT BATCH
          </div>

          <div className="mt-6 w-fit self-end rounded-full border border-violet-200 bg-violet-50/80 px-5 py-3 text-xs text-indigo-800 sm:text-sm lg:mt-auto lg:mb-2">
            Placement-Ready Portfolio • 1:1 Mentorship
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-12 grid grid-cols-2 gap-y-6 rounded-3xl border border-indigo-100 bg-white/70 py-6 shadow-lg shadow-indigo-900/5 lg:grid-cols-4 lg:divide-x lg:divide-indigo-100">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col items-center gap-2 px-3 text-center sm:flex-row sm:justify-center sm:gap-4 sm:text-left">
            <Icon className={`h-10 w-10 shrink-0 ${s.color}`}>{s.icon}</Icon>
            <div>
              <p className="text-xl font-bold lg:text-2xl">{s.value}</p>
              <p className="text-xs text-slate-600 sm:text-sm">{s.label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>    
    </div>
  )
}


export default HeroBanner