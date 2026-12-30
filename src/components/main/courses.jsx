import { useState, useRef } from 'react'
import {
  ArrowLeft, ArrowRight, Clock, SignalHigh, ShieldCheck, Cloud, Code, BrainCircuit,
  TrendingUp, Network, Database, Calculator, Megaphone, Compass,
  GraduationCap, Briefcase, Zap, Trophy,
} from 'lucide-react'

const files = import.meta.glob('../../assets/courses/*.{png,jpg,jpeg,webp,svg}', {
  eager: true,
  import: 'default',
})

const images = {}
for (const path in files) {
  images[path.split('/').pop().split('.')[0]] = files[path]
}

// Order matters: first entry uses course1, second uses course2, and so on
const courses = [
    { domain: 'Cloud Computing', title: 'Cloud Computing with AI', slug: 'cloud-computing-with-ai', line: 'Build. Deploy. Scale.', icon: Cloud },
    { domain: 'Cyber Security', title: 'Cyber Security with AI', slug: 'cyber-security-with-ai', line: 'Learn. Secure. Grow.', icon: ShieldCheck },
    { domain: 'Web Development', title: 'Software with AI', slug: 'full-stack-web-dev', line: 'Code. Create. Innovate.', icon: Code },
    { domain: 'Data Science', title: 'Data Science with AI', slug: 'diploma-in-data-science', line: 'Analyse. Predict. Decide.', icon: TrendingUp },
    { domain: 'AI & ML', title: 'AI & Machine Learning', slug: 'machine-learning', line: 'Train. Test. Deploy.', icon: BrainCircuit },
    { domain: 'Networking', title: 'Networking', slug: 'networking', line: 'Connect. Configure. Manage.', icon: Network },
    { domain: 'Accounts & Finance', title: 'Accounts & Finance', slug: 'accounting-and-finance', line: 'Build a career in finance.', icon: Calculator },
    { domain: 'CAD/CAM/CAE', title: 'CAD/CAM/CAE', slug: 'civil-cad', line: 'Design. Simulate. Build.', icon: Compass },
    { domain: 'SAP', title: 'SAP Certification', slug: 'sap-fico', line: 'Get Certified. Grow Faster.', icon: Database },
    { domain: 'Digital Marketing', title: 'Digital Marketing with AI', slug: 'digital-marketing-with-ai', line: 'Plan. Promote. Grow.', icon: Megaphone },
  ];

const features = [
  { text: 'Expert-Led Training', icon: GraduationCap },
  { text: 'Industry-Relevant Skills', icon: Briefcase },
  { text: 'Career Support', icon: Zap },
  { text: '100% Placement Assistance', icon: Trophy },
]

const total = courses.length + 1 // + the final "view all" slide
const courseHref = (slug) => `/courses/${slug}`

const CourseCard = ({ course, number, active }) => {
  const image = images[`course${number}`]
  const DomainIcon = course.icon

  return (
    <div className="flex h-full flex-col p-3 lg:p-4">
      <div className="group relative aspect-[2/1] overflow-hidden rounded-xl bg-gradient-to-br from-slate-700 to-slate-900">
        {image && <img src={image} alt={course.domain} className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105" />}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at center, transparent 2%, rgba(0, 0, 0, 0.28) 100%)' }}
        />
        <span className="absolute left-3 top-3 flex items-center gap-2 rounded-lg bg-slate-900/70 px-3 py-2 text-xs font-medium text-white backdrop-blur">
          <DomainIcon className="h-4 w-4" />
          {course.domain}
        </span>
      </div>

      <div className="flex items-center justify-between gap-3 px-2 pt-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900 lg:text-xl">{course.title}</h3>
          <p className="mt-1 text-sm text-slate-600">{course.line}</p>
        </div>
        <a
          href={courseHref(course.slug)}
          tabIndex={active ? 0 : -1}
          aria-label={`Open ${course.title}`}
          className={`grid h-11 w-11 shrink-0 place-items-center rounded-full transition ${active ? 'bg-slate-950 text-white' : 'bg-slate-200 text-slate-900'}`}
        >
          <ArrowRight className="h-5 w-5" />
        </a>
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-4 px-2 pb-1 pt-4 text-xs text-slate-600">
        <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" />6 Months</span>
        <span className="h-4 w-px bg-slate-300" />
        <span className="flex items-center gap-1.5"><SignalHigh className="h-4 w-4" />Beginner to Advanced</span>
      </div>
    </div>
  )
}

const Course = () => {
  const [active, setActive] = useState(1)
  const touchX = useRef(null)

  const goTo = (i) => setActive(Math.max(0, Math.min(total - 1, i)))

  const onTouchEnd = (e) => {
    if (touchX.current === null) return
    const distance = e.changedTouches[0].clientX - touchX.current
    if (Math.abs(distance) > 50) goTo(active + (distance < 0 ? 1 : -1))
    touchX.current = null
  }

  const arrow = 'absolute top-1/2 z-30 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-slate-200 bg-white text-slate-900 shadow-lg transition hover:scale-110 disabled:pointer-events-none disabled:opacity-30'

  return (
    <section className="mx-auto w-[92%] py-12 text-slate-900 lg:w-[85%]">
      {/* Heading */}
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div>
          <p className="flex items-center gap-3 text-xs font-semibold tracking-widest">
            <span className="h-px w-10 bg-slate-800" />
            OUR COURSES
          </p>
          <h2 className="mt-2 text-[clamp(2.25rem,4vw,5rem)] font-extrabold leading-tight tracking-tight">
            Job Ready <span className="mobile-solid-outline text-transparent [-webkit-text-stroke:1.5px_#0f172a]">Courses</span>
          </h2>
          <p className="mt-2 max-w-xl text-slate-600">
            Gain industry-relevant skills with expert-led courses, designed to make you job-ready in today's tech-driven world.
          </p>
        </div>
        <a href="/courses" className="flex items-center gap-3 rounded-full bg-slate-950 px-6 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-slate-700">
          View All Courses <ArrowRight className="h-4 w-4" />
        </a>
      </div>

      {/* Carousel */}
      <div className="relative mt-6">
        <div
          className="grid overflow-x-clip py-10"
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={onTouchEnd}
        >
          {Array.from({ length: total }, (_, i) => {
            const offset = i - active
            const isActive = offset === 0
            const visible = Math.abs(offset) <= 1

            return (
              <div
                key={i}
                onClick={() => !isActive && goTo(i)}
                aria-hidden={!isActive}
                className={`w-[82%] justify-self-center rounded-2xl border bg-white transition-all duration-500 ease-out [grid-area:1/1] sm:w-[60%] lg:w-[31%] ${
                  isActive ? 'z-20 border-indigo-200 shadow-2xl shadow-slate-900/20' : 'z-10 cursor-pointer border-slate-200 shadow-lg'
                } ${visible ? '' : 'pointer-events-none invisible'}`}
                style={{
                  transform: `translateX(${offset * 104}%) scale(${isActive ? 1.06 : 0.9})`,
                  opacity: visible ? (isActive ? 1 : 0.8) : 0,
                }}
              >
                {i < courses.length ? (
                  <CourseCard course={courses[i]} number={i + 1} active={isActive} />
                ) : (
                  <div className="flex h-full min-h-72 flex-col items-center justify-center gap-4 p-8 text-center">
                    <h3 className="text-2xl font-bold">Want to see more?</h3>
                    <p className="text-sm text-slate-600">To see more courses, click View All Courses.</p>
                    <a href="/courses" tabIndex={isActive ? 0 : -1} className="rounded-full bg-slate-950 px-6 py-3 text-sm font-medium text-white">
                      View All Courses →
                    </a>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <button onClick={() => goTo(active - 1)} disabled={active === 0} aria-label="Previous course" className={`${arrow} -left-2 lg:-left-6`}>
          <ArrowLeft className="h-5 w-5" />
        </button>
        <button onClick={() => goTo(active + 1)} disabled={active === total - 1} aria-label="Next course" className={`${arrow} -right-2 lg:-right-6`}>
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2">
        {Array.from({ length: total }, (_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-2 rounded-full transition-all ${i === active ? 'w-8 bg-slate-950' : 'w-2 bg-slate-300'}`}
          />
        ))}
      </div>

      {/* Features */}
      <div className="mt-10 grid grid-cols-2 gap-y-5 rounded-3xl border border-slate-200 bg-white/70 py-5 lg:grid-cols-4 lg:divide-x lg:divide-slate-300">
        {features.map(({ text, icon: FeatureIcon }) => (
          <div key={text} className="flex items-center justify-center gap-3 px-3 text-sm">
            <FeatureIcon className="h-7 w-7 shrink-0" strokeWidth={1.5} />
            {text}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Course
