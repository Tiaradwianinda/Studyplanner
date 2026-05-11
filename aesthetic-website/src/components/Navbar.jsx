import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className='navbar'>
      <h2 className='logo'>YoursPlanner</h2>

      <div className='nav-links'>
        <Link to='/'>Home</Link>
        <Link to='/studyplan'>Study Plan</Link>
        <Link to='/notes'>Notes</Link>
        <Link to='/contact'>Contact</Link>
        <Link to="/profile">Profile</Link>
      </div>
    </nav>
  )
}

export default Navbar