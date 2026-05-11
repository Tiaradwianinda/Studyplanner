import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from '../components/Navbar'

import Home from '../pages/Home'
import StudyPlan from '../pages/StudyPlan'
import Notes from '../pages/Notes'
import Contact from '../pages/Contact'
import Profile from '../pages/Profile'

function AppRouter() {
  return (

    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/studyplan"
          element={<StudyPlan />}
        />

        <Route
          path="/notes"
          element={<Notes />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

        <Route
          path="/profile"
          element={<Profile />}
        />

      </Routes>

    </BrowserRouter>

  )
}

export default AppRouter