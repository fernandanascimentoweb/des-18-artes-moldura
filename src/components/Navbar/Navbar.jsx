import React from 'react'
import './navbar.css'


const Navbar = () => {
  return (
    <nav className='navbar container'>
        <div className='logo'>
            <h1>Art</h1>
        </div>
        <ul className='nav-links'>
            <li>Loja</li>
            <li>História</li>
            <li>Artista</li>
            <li>Pinturas</li>
        </ul>
    </nav>
  )
}

export default Navbar