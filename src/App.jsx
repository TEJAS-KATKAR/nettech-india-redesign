import React from 'react'
import Home from './pages/Home.jsx';
import Header from './components/main/header.jsx'
import Footer from './components/footer/footer.jsx'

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

const App = () => {
  return (
    <div
      className="min-h-screen bg-white"
      style={{ backgroundImage: background }}
    >
      <Header />
      <Home/>
      <Footer />
    </div>
  )
}

export default App