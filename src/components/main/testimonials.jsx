import React, { useState, useRef } from 'react'
import { ArrowLeft, ArrowRight, Star } from 'lucide-react'

const colors = ['bg-cyan-700/70', 'bg-slate-500', 'bg-indigo-950', 'bg-teal-700', 'bg-violet-700', 'bg-sky-800']

const reviews = [
    { name: 'Tulin Padhy', course: 'AutoCAD', text: "I am Tulin padhy joined the Autocad for past two months. My trainer Bhagyashri mam is a best trainer. She is an active and well knowledged trainer. I am very much benefitted after joining NetTech. Hopefully soon I'll achieve my goal. Thank you" },
    { name: 'Vrushabh Naresh Pandirkar', course: 'Cyber Security', text:'In the NetTech India I learn since last 4-5 months. I learn very well in that software which I have taken. Under the good guidance of Danish sir and Manoj sir. They give us knowledge about the course and which will require for the interviews. Also takes the test for better understanding.' },
    { name: 'Harsh Marothiya', course: 'Campus Program', text: "NetTech India is a very good training institute. All the facilities here are good and the faculties are also good. Sheetal ma'am really teaches well, we understand her very well!" },
    { name: 'Vrushabh Naresh Pandirkar', course: 'Data Science', text: "In the NetTech India I learn since last 4-5 months. I learn very well in that software which I have taken. Under the good guidance of Danish sir and Manoj sir. They give us knowledge about the course and which will require for the interviews. Also takes the test for better understanding." },
    { name: 'Harsh Marothiya', course: 'Cyber Security', text: "NetTech India is a very good training institute. All the facilities here are good and the faculties are also good. Sheetal ma'am really teaches well, we understand her very well!" },
    { name: 'Aditya wagh', course: 'Web Development', text: "Shital mam is absolutely a perfect teacher. Things like solving doubts, teaching well, guiding well." },
    { name: 'Samiksha Kolsumkar', course: 'Data Science', text: "NetTech India is a good institute for interior software. Faculty of NetTech India is very supporting to their students. Special Thanks to Bhagyashri mam for teaching good designing softwares." },
    { name: 'Sakshi Vinayak Sathe', course: 'Cloud Computing', text: "Best Python mentor! You turned coding into something exciting and understandable. Mayur Sir, your teaching style and real-world examples made learning Python and SQL enjoyable and meaningful. Not just Python, you taught us how to think logically. That's the most valuable skill in Data Science. Thank you, Mayur sir!!" },
    { name: 'Chaitali Dharma Rokade', course: 'Cyber Security', text: "mayur sir explained concepts clearly and made the session easy to understanding. Mayur sir explained topics well and sir was supportive and approachable." },
    
]

const total = reviews.length

const getInitials = (name) => {
  const parts = name.split(' ')
  return parts[0][0] + parts[parts.length - 1][0]
}

const Testimonials = () => {
  const [active, setActive] = useState(1)
  const touchX = useRef(null)

  // Wraps around, so the slider loops
  const goTo = (i) => setActive((i + total) % total)

  const onTouchEnd = (e) => {
    if (touchX.current === null) return
    const distance = e.changedTouches[0].clientX - touchX.current
    if (Math.abs(distance) > 50) goTo(active + (distance < 0 ? 1 : -1))
    touchX.current = null
  }

  const arrow = 'grid h-10 w-10 shrink-0 place-items-center rounded-full border border-slate-300 bg-white transition hover:bg-slate-900 hover:text-white'

  return (
    <section className="mx-auto w-[92%] py-14 text-center text-slate-900 lg:w-[85%]">
      <p className="text-xs font-medium tracking-widest text-slate-500 sm:text-sm">TESTIMONIALS • NETTECH INDIA</p>
      <h2 className="mt-3 text-[clamp(2.25rem,4vw,5rem)] font-extrabold leading-tight tracking-tight">
        Student <span className="text-transparent [-webkit-text-stroke:1.5px_#3b3f9f]">Testimonials</span>
      </h2>

      <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2 text-sm shadow-sm">
        <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
        <b>4.9/5</b> <span className="text-slate-400">•</span> 1,200+ Google Reviews
      </div>

      {/* Slider */}
      <div
        className="mt-6 grid overflow-x-clip py-8 text-left"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={onTouchEnd}
      >
        {reviews.map((r, i) => {
          let offset = (i - active + total) % total
          if (offset > total / 2) offset -= total
          const isActive = offset === 0
          const visible = Math.abs(offset) <= 1

          return (
            <article
              key={`${r.name}-${r.course}-${i}`}
              onClick={() => goTo(i)}
              aria-hidden={!isActive}
              className={`w-[85%] justify-self-center rounded-2xl border bg-white p-5 transition-all duration-500 [grid-area:1/1] sm:w-[60%] lg:w-[31%] lg:p-6 ${
                isActive ? 'z-20 border-slate-300 shadow-2xl shadow-slate-900/15' : 'z-10 cursor-pointer border-slate-200 shadow-md'
              } ${visible ? '' : 'pointer-events-none invisible'}`}
              style={{
                transform: `translateX(${offset * 105}%) scale(${isActive ? 1.04 : 0.93})`,
                opacity: visible ? (isActive ? 1 : 0.75) : 0,
              }}
            >
              <div className="flex items-start justify-between gap-3">
                <span className={`grid h-14 w-14 place-items-center rounded-full text-lg font-bold text-white ${colors[i % colors.length]}`}>
                  {getInitials(r.name)}
                </span>
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs text-indigo-800">{r.course}</span>
              </div>
              <h3 className="mt-4 text-lg font-semibold">{r.name}</h3>
              <div className="mt-2 flex gap-0.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">{r.text}</p>
            </article>
          )
        })}
      </div>

      {/* Arrows and dots */}
      <div className="flex items-center justify-center gap-4">
        <button onClick={() => goTo(active - 1)} aria-label="Previous review" className={arrow}>
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div className="flex max-w-[200px] flex-wrap justify-center gap-1.5 sm:max-w-none">
          {reviews.map((r, i) => (
            <button
              key={`${r.name}-${r.course}-${i}`}
              onClick={() => goTo(i)}
              aria-label={`Go to review ${i + 1}`}
              className={`h-2 w-2 rounded-full ${i === active ? 'bg-indigo-600' : 'bg-slate-300'}`}
            />
          ))}
        </div>
        <button onClick={() => goTo(active + 1)} aria-label="Next review" className={arrow}>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <a href="#" className="mt-7 inline-flex items-center gap-3 rounded-lg bg-slate-900 px-6 py-3 text-sm font-medium text-white hover:bg-slate-700">
        Read More Reviews <ArrowRight className="h-4 w-4" />
      </a>
    </section>
  )
}

export default Testimonials
