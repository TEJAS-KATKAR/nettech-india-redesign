import { useState } from 'react'
import { MapPin, ArrowRight } from 'lucide-react'

const files = import.meta.glob('../../assets/branches/*.{png,jpg,jpeg,webp,avif}', {
  eager: true,
  import: 'default',
})

const images = {}
for (const path in files) {
  images[path.split('/').pop().split('.')[0]] = files[path]
}

// Order matters: first is branch1, last (Pune) is branch8
// Replace each map value with that branch's Google Maps link
const branches = [
  { name: 'Thane', address: '203, Ratnamani Building, Dada Patil Wadi, Shivaji Nagar, Naupada, Thane West, Thane,', map: 'https://www.google.com/maps?cid=9283609379996708771&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF' },
  { name: 'Andheri', address: '1st floor, Next PS Derma World, Block No. 101, Business Square, Andheri West', map: 'https://maps.google.com/?cid=13604775542025617229&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF' },
  { name: 'Dadar', address: '1st Floor, Rukmini Niketan, 356/A, Ranade Rd, next to Post Office, Dadar West', map: 'https://www.google.com/maps?cid=8087010338739388916&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF' },
  { name: 'Nerul', address: 'Railway Station, 302, A Wing Om Shivam Center, Sector 20, Nerul East', map: 'https://www.google.com/maps?cid=14429786613785825761&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF' },
  { name: 'Kalyan', address: '101, Chandulal Joshi Plaza, above JK Burger, opp. Kalyan Railway Reservation Office, Kalyan', map: 'https://www.google.com/maps?cid=14036712009992886732&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF' },
  { name: 'Borivali', address: 'Platform No. 3, Goyal Shopping Centre, 201, 2nd Floor, opp. BORIVALI RAILWAY STATION, A-Wing', map: 'https://www.google.com/maps?cid=4935355633078898530&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF' },
  { name: 'Ghatkopar', address: 'Building no. 136, Vishal Pantnagar CHS Ltd, 102, near Vanita Vikas School, Pant Nagar, Ghatkopar East', map: 'https://maps.google.com/?cid=15535794852162666067&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF' },
  { name: 'Pune', address: 'Pune branch', map: 'PASTE_PUNE_MAP_LINK', soon: true },
]

const features = ['High-End Lab Infrastructure', '50+ Workstations', 'Interactive Learning Zones']

const Branches = () => {
  const [active, setActive] = useState(0) // Thane selected first
  const branch = branches[active]
  const number = String(active + 1).padStart(2, '0')
  const image = images[`branch${active + 1}`]

    return (
        <section className="mx-auto w-[96%] py-10 text-slate-900 sm:w-[98%] lg:w-[65%] lg:py-14">
          {/* Heading */}
          <div className="text-center">
            <p className="text-[10px] font-medium tracking-widest text-slate-500 sm:text-sm">
              OUR NETWORK <span className="mx-2">•</span> ACROSS MUMBAI & PUNE
            </p>
            <h2 className="mt-3 text-[clamp(2.25rem,4.5vw,5.5rem)] font-extrabold leading-tight tracking-tight">
              Our <span className="mobile-solid-outline text-transparent [-webkit-text-stroke:1.5px_#2b3fae] sm:[-webkit-text-stroke:2px_#2b3fae]">Branches</span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 sm:text-base lg:text-lg">
              State-of-the-art training facilities equipped with modern IT labs, expert trainers, and dedicated learning spaces.
            </p>
          </div>
    
          {/* List on the left, image on the right, on every screen */}
          <div className="mt-6 grid grid-cols-[minmax(92px,1fr)_2.3fr] gap-2 sm:gap-4 lg:mt-10 lg:grid-cols-[1fr_2.1fr] lg:gap-8">
            <ul className="flex min-w-0 flex-col gap-1.5 lg:gap-2.5">
              {branches.map((b, i) => {
                const selected = i === active
    
                return (
                  <li key={b.name} className="flex-1">
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      aria-pressed={selected}
                      className={`flex h-full min-h-9 w-full cursor-pointer items-center gap-1 rounded-lg border px-1.5 text-left text-[11px] font-medium transition duration-300 sm:gap-2 sm:px-3 sm:text-sm lg:min-h-12 lg:gap-3 lg:rounded-xl lg:px-4 lg:text-base ${
                        selected
                          ? 'border-indigo-400 bg-gradient-to-r from-[#1e2f8f] to-[#5660d6] text-white shadow-lg shadow-indigo-900/25'
                          : 'border-slate-200 bg-white/70 hover:border-indigo-300'
                      }`}
                    >
                      <span className={selected ? 'text-indigo-200' : 'text-slate-400'}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <MapPin className="hidden h-4 w-4 shrink-0 sm:block" />
                      {b.name}
                      {b.soon ? (
                        <span className="ml-auto hidden rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs text-amber-700 xl:block">
                          Coming Soon →
                        </span>
                      ) : (
                        selected && (
                          <span className="ml-auto hidden rounded-full bg-white/20 px-3 py-1 text-xs xl:block">Active Hub</span>
                        )
                      )}
                    </button>
                  </li>
                )
              })}
            </ul>
    
            {/* Image panel */}
            <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-1 shadow-xl shadow-indigo-900/10 lg:rounded-3xl lg:p-2">
              <div className="group relative flex h-full min-h-[340px] flex-col justify-between gap-3 overflow-hidden rounded-xl bg-gradient-to-br from-slate-300 to-slate-500 p-2 sm:p-4 lg:min-h-[480px] lg:rounded-2xl lg:p-5">
                {image && (
                  <img key={active} src={image} alt={`${branch.name} campus`} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                )}
    
                <div className="relative flex w-fit items-center gap-1 rounded-lg bg-white/85 px-2 py-1 text-[10px] font-semibold shadow backdrop-blur sm:gap-2 sm:rounded-xl sm:px-4 sm:py-2 sm:text-base">
                  <MapPin className="h-3 w-3 text-indigo-600 sm:h-4 sm:w-4" />
                  {number} <span className="text-indigo-600">•</span> {branch.name} Campus
                </div>
    
                <div className="relative flex flex-col items-start gap-2 md:flex-row md:items-end md:justify-between md:gap-4">
                  <div className="rounded-lg bg-white/85 p-2 shadow backdrop-blur sm:rounded-2xl sm:p-4">
                    <h3 className="text-[11px] font-semibold sm:text-base">{branch.address}</h3>
                    <ul className="mt-1 list-inside list-disc space-y-0.5 text-[9px] text-slate-600 sm:mt-2 sm:space-y-1 sm:text-sm">
                      {features.map((f) => <li key={f}>{f}</li>)}
                    </ul>
                  </div>
    
                  <div className="flex shrink-0 flex-col items-end gap-3 self-end">
                    <span className="hidden items-center gap-2 rounded-full bg-white/85 px-4 py-2 text-xs shadow backdrop-blur md:flex">
                      <span className="h-2 w-2 rounded-full bg-indigo-500" />
                      Explore Campus Features
                    </span>
    
                    {branch.soon ? (
                      <span className="rounded-full border border-amber-300 bg-amber-50 px-3 py-1.5 text-[11px] font-medium text-amber-700 sm:px-6 sm:py-3 sm:text-sm">
                        Coming Soon
                      </span>
                    ) : (
                      <a
                        href={branch.map}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 rounded-full border border-indigo-600 bg-white px-3 py-1.5 text-[11px] font-medium text-indigo-800 shadow-lg transition hover:bg-indigo-700 hover:text-white sm:gap-3 sm:px-6 sm:py-3 sm:text-sm"
                      >
                        Open Map <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )
    }

export default Branches
