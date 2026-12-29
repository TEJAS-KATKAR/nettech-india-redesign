import Home from './pages/Home.jsx'
import About from './pages/Aboutus.jsx'
import Contact from './pages/contact.jsx'
import Placement from './pages/placements.jsx'
import Blog from './pages/Blog.jsx'
import BlogDetail from './pages/BlogDetail.jsx'
import CourseDetail from './pages/CourseDetail.jsx'
import Courses from './pages/Courses.jsx'
import CourseFinderQuiz from './components/course/CourseFinderQuiz.jsx'
import SiteLayout from './layouts/SiteLayout.jsx'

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
    <SiteLayout>
      {courseSlug ? (
        <CourseDetail slug={courseSlug} />
      ) : blogSlug ? (
        <BlogDetail slug={blogSlug} />
      ) : Page ? (
        <Page />
      ) : (
        <EmptyPage title={page?.title || 'Page not found'} />
      )}
    </SiteLayout>
  )
}

export default App
