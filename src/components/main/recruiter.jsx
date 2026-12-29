
// Each entry is one column. Numbers match recruiter1.png to recruiter20.png
const columns = [
  { type: 'tall', ids: [1] },
  { type: 'stack', ids: [2, 3] },
  { type: 'wide', ids: [4] },
  { type: 'tall', ids: [5] },
  { type: 'stack', ids: [6, 7] },
  { type: 'tall', ids: [8] },
  { type: 'wide', ids: [9] },
  { type: 'stack', ids: [10, 11] },
  { type: 'tall', ids: [12] },
  { type: 'wide', ids: [13] },
  { type: 'stack', ids: [14, 15] },
  { type: 'tall', ids: [16] },
  { type: 'stack', ids: [17, 18] },
  { type: 'wide', ids: [19] },
  { type: 'tall', ids: [20] },
]

const widths = {
  tall: 'w-36 lg:w-44 min-[1800px]:w-56',
  stack: 'w-32 lg:w-40 min-[1800px]:w-48',
  wide: 'w-52 lg:w-60 min-[1800px]:w-72',
}

const files = import.meta.glob('../../assets/recruiters/*.{png,jpg,jpeg,webp,svg}', {
    eager: true,
    import: 'default',
  })
  
  const logos = {}
  for (const path in files) {
    const name = path.split('/').pop().split('.')[0] // "recruiter1"
    logos[name] = files[path]
  }

  const LogoCard = ({ id }) => {
    const src = logos[`recruiter${id}`]
  
    return (
      <div className="group flex min-h-0 flex-1 items-center justify-center rounded-2xl border border-indigo-100 bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg hover:shadow-indigo-900/10">
        {src ? (
          <img src={src} alt={`Recruiter ${id}`} className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105" />
        ) : (
          <span className="text-sm font-semibold text-slate-400">Recruiter {id}</span>
        )}
      </div>
    )
  }

const Group = ({ hidden }) => (
  <div aria-hidden={hidden} className="flex shrink-0 gap-3 pr-3">
    {columns.map((col) => (
      <div key={col.ids[0]} className={`flex flex-col gap-3 ${widths[col.type]}`}>
        {col.ids.map((id) => (
          <LogoCard key={id} id={id} />
        ))}
      </div>
    ))}
  </div>
)

const Recruiter = () => {
  return (
    <section className="mx-auto w-[92%] py-10 lg:w-[85%]">
      <style>{`
        @keyframes recruiter-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .recruiter-track { animation: recruiter-scroll 55s linear infinite; }
        {/*.recruiter-box:hover .recruiter-track { animation-play-state: paused; }*/}
        @media (prefers-reduced-motion: reduce) {
          .recruiter-track { animation: none; }
          .recruiter-box { overflow-x: auto; }
        }
      `}</style>

      <h2 className="mb-4 text-2xl font-semibold text-slate-900 lg:text-3xl flex justify-center items-center">Our Recruiters</h2>

      <div className="recruiter-box overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]">
        <div className="recruiter-track flex h-36 w-max lg:h-44 min-[1800px]:h-52">
          <Group />
          <Group hidden />
        </div>
      </div>
    </section>
  )
}

export default Recruiter
