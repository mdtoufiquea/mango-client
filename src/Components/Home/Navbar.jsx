import React from 'react';
import { Link, NavLink } from 'react-router';
import './Navbar.css'
const Navbar = () => {
    const links = <>
    <NavLink to='/'><li>Home</li></NavLink>
    <NavLink to='/allPlants'><li>All Plants</li></NavLink>
    <NavLink to='/addPlants'><li>Add Plants</li></NavLink>
    <NavLink to='/myPlants'><li>My Plants</li></NavLink>
    
    </>
    return (
        <div>
            <div className="navbar bg-amber-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-gray-800 rounded-box z-1 mt-3 w-52 p-2 shadow text-white space-y-2">
        {links}
      </ul>
    </div>

    <div>
        <img className='md:w-14 w-10 rounded-full' src="https://t4.ftcdn.net/jpg/03/56/84/45/240_F_356844515_opdXw8E0M4sUUQgK0zpJUr6Usijo1L4g.jpg" alt="" />
    </div>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1 space-x-5 text-xl">
      {links}
    </ul>
  </div>
  <div className="navbar-end">
    <button className='btn bg-gray-700 text-white'>Signup</button>
    <button className='btn bg-gray-700 text-white'>Signin</button>
    <button className='btn bg-gray-700 text-white'>Logout</button>

  </div>
</div>
        </div>
    );
};

export default Navbar;