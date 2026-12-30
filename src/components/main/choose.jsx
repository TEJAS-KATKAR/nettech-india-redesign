import { Briefcase, Play, Users, TrendingUp, ShieldCheck, ArrowRight } from 'lucide-react'
import logo3d from '../../assets/chooseNT.webp'

const YouTube = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M23 7.2a3 3 0 00-2.1-2.1C19 4.5 12 4.5 12 4.5s-7 0-8.9.6A3 3 0 001 7.2 31 31 0 00.5 12 31 31 0 001 16.8a3 3 0 002.1 2.1c1.9.6 8.9.6 8.9.6s7 0 8.9-.6a3 3 0 002.1-2.1 31 31 0 00.5-4.8 31 31 0 00-.5-4.8zM9.7 15.3V8.7l6 3.3z" />
  </svg>
)

const left = [
  { title: '100% Placement Support', text: 'Get hired through 4000+ trusted hiring partners.', icon: Briefcase },
  { title: 'Paid Internship', text: 'Launch your career with paid internships today.', icon: Play },
  { title: 'Free Personality Development', text: 'Build confidence and leadership skills for free.', icon: Users },
]

const right = [
  { title: 'Industry-Recognized Certification', text: 'Earn globally recognised certification to stand out.', icon: TrendingUp },
  { title: 'Free YouTube Mastery', text: 'Free YouTube training for future creators.', icon: YouTube },
  { title: 'Generation AI-X & Cyber Security', text: 'Future-ready AI & Cyber Security training.', icon: ShieldCheck },
]

const Feature = ({ item, side }) => {
  const FeatureIcon = item.icon

  return (
    <li className="group flex items-center gap-4">
      {side === 'right' && <Connector reverse />}
      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-white bg-slate-100 text-slate-950 shadow-lg shadow-slate-900/10 transition duration-300 group-hover:scale-110 group-hover:bg-slate-950 group-hover:text-white 2xl:h-16 2xl:w-16">
        <FeatureIcon className="h-6 w-6 2xl:h-7 2xl:w-7" />
      </span>
      <div className="max-w-[270px]">
        <h3 className="font-bold text-slate-950 2xl:text-lg">{item.title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.text}</p>
      </div>
      {side === 'left' && <Connector />}
    </li>
  )
}

const Connector = ({ reverse }) => (
  <span className={`hidden min-w-6 flex-1 items-center xl:flex ${reverse ? 'flex-row-reverse' : ''}`}>
    <span className="h-px flex-1 bg-slate-300" />
    <span className="h-1.5 w-1.5 rounded-full bg-slate-900" />
  </span>
)

const Sparkle = ({ className }) => (
  <svg className={`absolute h-7 w-7 animate-pulse text-slate-950 ${className}`} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0c1 8 4 11 12 12-8 1-11 4-12 12-1-8-4-11-12-12C8 11 11 8 12 0z" />
  </svg>
)

const Choose = () => {
  return (
    <section className="mx-auto w-[92%] py-14 text-center lg:w-[88%]">
      <style>{`
        @keyframes nt-float { 50% { transform: translateY(-14px); } }
        .nt-float { animation: nt-float 4s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .nt-float { animation: none; } }
      `}</style>

      {/* Heading */}
      <div className="flex items-center justify-center gap-5">
        <span className="h-px w-16 bg-slate-400 sm:w-48" />
        <span className="whitespace-nowrap rounded-full border border-slate-800 px-4 py-1.5 text-sm font-medium">Why Choose Us?</span>
        <span className="h-px w-16 bg-slate-400 sm:w-48" />
      </div>
      <h2 className="mt-6 text-[clamp(2.25rem,4.5vw,5.5rem)] font-extrabold leading-tight tracking-tight text-slate-950">
        Built for Your <span className="mobile-solid-outline text-transparent [-webkit-text-stroke:1.5px_#020617]">Career</span>
      </h2>
      <p className="mx-auto mt-3 max-w-2xl text-slate-600 lg:text-lg">
        More than just courses — we're your partner in building a successful career with practical skills and real-world learning.
      </p>

      {/* Features + logo */}
      <div className="mt-10 grid items-center gap-8 text-left md:grid-cols-2 lg:grid-cols-[1fr_1.1fr_1fr]">
        <ul className="space-y-10">
          {left.map((item) => <Feature key={item.title} item={item} side="left" />)}
        </ul>

        <div className="relative order-first mx-auto aspect-square w-full max-w-md md:col-span-2 lg:order-none lg:col-span-1">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 400" fill="none" stroke="#94a3b8">
            <ellipse cx="200" cy="200" rx="190" ry="95" transform="rotate(-15 200 200)" />
            <ellipse cx="200" cy="200" rx="185" ry="105" transform="rotate(-22 200 200)" opacity="0.4" />
          </svg>
          <Sparkle className="right-[8%] top-[22%]" />
          <Sparkle className="bottom-[22%] left-[8%]" />

          <img src={logo3d} alt="NetTech India" className="nt-float absolute inset-0 m-auto w-[68%] object-contain" />
          <span className="absolute bottom-[10%] left-1/2 h-5 w-1/2 -translate-x-1/2 rounded-full bg-indigo-900/25 blur-xl" />
        </div>

        <ul className="space-y-10">
          {right.map((item) => <Feature key={item.title} item={item} side="right" />)}
        </ul>
      </div>

      <a href="/courses" className="mt-10 inline-flex items-center gap-3 rounded-full bg-slate-950 px-8 py-4 text-sm font-medium text-white shadow-xl shadow-indigo-500/30 transition hover:-translate-y-1">
        Explore Courses <ArrowRight className="h-4 w-4" />
      </a>
    </section>
  )
}

export default Choose
