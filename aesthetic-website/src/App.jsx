import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'

import Home from './pages/Home'
import StudyPlan from './pages/StudyPlan'
import Contact from './pages/Contact'
import Notes from './pages/Notes'

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/studyplan' element={<StudyPlan />} />
        <Route path='/notes' element={<Notes />} />
        <Route path='/contact' element={<Contact />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App