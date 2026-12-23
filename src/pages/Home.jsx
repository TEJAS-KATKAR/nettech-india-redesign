import React from 'react'
import Header from '../components/main/header.jsx'
import HeroBanner from '../components/main/herobanner.jsx'
import Recruiter from '../components/main/recruiter.jsx'
import Course from '../components/main/courses.jsx'
import Universities from '../components/main/universities.jsx'
import Choose from '../components/main/choose.jsx'

const Home = () => {
  return (
    <div>
        <Header/>
        <HeroBanner/>
        <Recruiter/>
        <Course/>
        <Choose/>
        <Universities/>
        
    </div>
  )
}

export default Home
