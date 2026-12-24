import React from 'react'
import HeroBanner from '../components/main/herobanner.jsx'
import Recruiter from '../components/main/recruiter.jsx'
import Course from '../components/main/courses.jsx'
import Universities from '../components/main/universities.jsx'
import Choose from '../components/main/choose.jsx'
import Branches from '../components/main/branches.jsx'
import Placement from '../components/main/placement.jsx'
import Testimonials from '../components/main/testimonials.jsx'

const Home = () => {
  return (
    <div>
        <HeroBanner/>
        <Recruiter/>
        <Course/>
        <Choose/>
        <Universities/>
        <Branches/>
        <Placement/>
        <Testimonials/>
    </div>
  )
}

export default Home
