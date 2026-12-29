import React from 'react'
import Home from './pages/Home.jsx'
import About from './pages/Aboutus.jsx'
import Contact from './pages/contact.jsx'
import Header from './components/header/navbar.jsx'
import Footer from './components/footer/footer.jsx'
import Placement from './pages/placements.jsx'
import Blog from './pages/Blog.jsx'
import BlogDetail from './pages/BlogDetail.jsx'
import CourseDetail from './pages/CourseDetail.jsx'
import Courses from './pages/Courses.jsx'
import CourseFinderQuiz from './components/course/CourseFinderQuiz.jsx'

// [x, y, colour]: x is left to right, y is top to bottom of the page
const spots = [
  ['0%', '0%', '129, 152, 255, 0.35'],    // blue
  ['100%', '12%', '103, 208, 240, 0.30'], // aqua
  ['0%', '30%', '180, 160, 255, 0.28'],   // lavender
  ['100%', '48%', '129, 152, 255, 0.28'], // blue
  ['5%', '66%', '103, 208, 240, 0.26'],   // aqua
  ['95%', '82%', '180, 160, 255, 0.28'],  // lavender
  ['10%', '100%', '129, 152, 255, 0.25'], // blue
]

const background = spots
  .map(([x, y, color]) =>
    `radial-gradient(circle 650px at ${x} ${y}, rgba(${color}), transparent 100%)`
  )
  .join(', ')

const pageRoutes = {
  '/': { title: 'Home', component: Home },
  '/about': { title: 'About Us', component: About },
  '/courses': { title: 'Courses', component: Courses },
  '/contact': { title: 'Contact Us', component: Contact },
  '/blog': { title: 'Blog', component: Blog },
  '/placement': { title: 'Placement', component: Placement },
  '/quiz': { title: 'Course Finder Quiz', component: CourseFinderQuiz },
}

const EmptyPage = ({ title }) => (
  <main className="mx-auto flex min-h-[55vh] w-[92%] flex-col items-center justify-center py-16 text-center text-slate-900 lg:w-[85%]">
    <h1 className="text-4xl font-bold">{title}</h1>
    <p className="mt-3 max-w-xl text-slate-600">
      This page is ready to be filled in. Please check back soon.
    </p>
  </main>
)

const App = () => {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/'

  const courseSlug = pathname.startsWith('/courses/')
    ? decodeURIComponent(pathname.replace('/courses/', ''))
    : null

  const blogSlug = pathname.startsWith('/blog/')
    ? decodeURIComponent(pathname.replace('/blog/', ''))
    : null

  const page = pageRoutes[pathname]
  const Page = page?.component

  return (
    <div
      className="min-h-screen bg-white"
      style={{ backgroundImage: background }}
    >
      <Header />
      {courseSlug ? (
        <CourseDetail slug={courseSlug} />
      ) : blogSlug ? (
        <BlogDetail slug={blogSlug} />
      ) : Page ? (
        <Page />
      ) : (
        <EmptyPage title={page?.title || 'Page not found'} />
      )}
      <Footer />
    </div>
  )
}

export default App