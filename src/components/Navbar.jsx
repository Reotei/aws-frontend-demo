import React from 'react'
import {Link} from 'react-router-dom';
import "./Navbar.css"

const Navbar =() => {
    return (
        <nav>
            <Link t0="/">
                <div>
                    <img src="../../assets/vite.svg" alt="GitHub Logo"/>
                    <h3>GitHub</h3>
                </div>
            </Link>
            <div>
                <Link to="/create">
                <p>Create a repo</p>
                </Link>
                <Link to="/profile">
                <p>Profile</p>
                </Link>
            </div>
        </nav>
    )
}
export default Navbar;