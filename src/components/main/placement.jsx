import { ArrowRight } from 'lucide-react'

const students = [
  { name: 'Siddhi Ghadi', role: 'Accounts & Tax Executive', company: 'Amit Y Parekh & Co', color: 'bg-slate-400' },
  { name: 'Sameer Devendra Mestry', role: 'Mechanical SolidWorks Draftsman', company: 'Aplab Limited', color: 'bg-cyan-700/70' },
  { name: 'Shubham Rajbhar', role: 'Hardware & Networking Eng.', company: 'V Tech', color: 'bg-stone-500/80' },
  { name: 'Vaishnavi Thombare', role: 'Desktop Support Engineer', company: 'SM2 Infotech', color: 'bg-indigo-700' },
  { name: 'Vishal Walekar', role: 'Software Automation Intern', company: 'Idolize Business Solutions', color: 'bg-slate-500/80' },
  { name: 'Rohan Harad', role: 'Junior Mechanical Designer', company: 'Shivam Electricals Pvt Ltd', color: 'bg-sky-800/60' },
  { name: 'Sejal Dilip Machivale', role: 'ML AI Trainee', company: 'Epcproman Pvt Ltd', color: 'bg-teal-700/50' },
  { name: 'Siddesh Bari', role: 'Software Tester', company: 'Techno Purple', color: 'bg-gray-600' },
  { name: 'Vishal Madan Pashte', role: 'Accounts Executive (SAP)', company: 'Osource Global', color: 'bg-slate-800' },
  { name: 'Akash Bharti', role: 'Jr Research Analyst', company: 'CONTEXIO', color: 'bg-slate-700' },
]

// First letter of the first and last name
const getInitials = (name) => {
  const parts = name.split(' ')
  return parts[0][0] + parts[parts.length - 1][0]
}

const Placement = () => {
  return (
    <section className="mx-auto w-[92%] py-14 text-center text-slate-900 lg:w-[90%]">
      {/* Heading */}
      <p className="text-xs font-medium tracking-widest text-slate-500 sm:text-sm">
        SUCCESS STORIES • NETTECH INDIA
      </p>
      <h2 className="mt-3 text-[clamp(2.25rem,4vw,5rem)] font-extrabold leading-tight tracking-tight">
        Our Placed <span className="mobile-solid-outline text-transparent [-webkit-text-stroke:1.5px_#0f172a]">Students</span>
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600 sm:text-base lg:text-lg">
        Celebrating our graduates who launched rewarding careers at leading companies nationwide.
      </p>

      {/* Cards */}
      <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 lg:gap-5 xl:grid-cols-5">
        {students.map((s) => (
          <li
            key={s.name}
            className="flex flex-col items-center rounded-xl border border-slate-200 bg-gradient-to-tr from-slate-100 via-white to-white px-2 py-5 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-900/10"
          >
            <span className={`grid h-12 w-12 place-items-center rounded-full text-base font-bold text-white sm:h-14 sm:w-14 sm:text-xl ${s.color}`}>
              {getInitials(s.name)}
            </span>
            <h3 className="mt-4 text-sm font-semibold sm:text-base">{s.name}</h3>
            <p className="mt-1 text-[11px] text-slate-500 sm:text-xs">{s.role}</p>

            <div className="mt-auto pt-4">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10px] sm:text-xs">
                <span className={`grid h-4 w-4 shrink-0 place-items-center rounded-full text-[9px] font-bold text-white ${s.color}`}>
                  {s.company[0]}
                </span>
                {s.company}
              </span>
            </div>
          </li>
        ))}
      </ul>

      <a
        href="/placement"
        className="mt-9 inline-flex items-center gap-3 rounded-lg bg-[#173a66] px-6 py-3 text-sm font-medium text-white shadow-lg shadow-slate-900/20 transition hover:bg-[#0f2a4d]"
      >
        View More Placements <ArrowRight className="h-4 w-4" />
      </a>
    </section>
  )
}

export default Placement
