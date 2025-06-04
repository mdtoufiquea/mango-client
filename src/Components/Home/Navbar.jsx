import React, { useContext, useState } from 'react';
import { Link, NavLink } from 'react-router';
import './Navbar.css'
import { AuthContext } from '../AuthContext/AuthContext';
import Swal from 'sweetalert2';
const Navbar = () => {
    const { users, signOutUser } = useContext(AuthContext)
    const [showEmail, setShowEmail] = useState(false);
    const links = <>
        <NavLink to='/'><li>Home</li></NavLink>
        <NavLink to={users ? '/addPlants' : '/login'}><li>Add Plants</li></NavLink>
        <NavLink to='/allPlants'><li>All Plants</li></NavLink>
        <NavLink to={users ? '/myPlants' : '/login'}><li>My Plants</li></NavLink>

    </>

    const handleLogOut = () => {
        signOutUser()
            .then(() => {
                console.log('logout successfully')

                Swal.fire({
                    position: "top-end",
                    icon: "success",
                    title: "Logout Successfully",
                    showConfirmButton: false,
                    timer: 1500
                });
            }).catch(error => {
                console.log(error)
            })
    }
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

                    <div className='flex gap-3'>
                        {showEmail && users?.email && (
                            <div>
                                <p className='font-bold text-gray-600'>{users.email}</p>
                                <img className='w-9 h-9 rounded-full my-auto' src={users.photoURL} alt="" />
                            </div>
                        )}
                        {
                            users && <div>
                                <img className='w-9 h-9 rounded-full my-auto' src={users.photoURL} alt="" />
                            </div>
                        }
                        {
                            users ? <button onClick={handleLogOut}
                                onMouseEnter={() => setShowEmail(true)}
                                onMouseLeave={() => setShowEmail(false)} className='btn 
                            bg-gray-700 text-white hover:bg-gray-800
                             '>Logout</button> : <Link to='/login'>
                                <button className='btn bg-gray-700 text-white'>Signin</button>
                            </Link>
                        }
                    </div>



                </div>
            </div>
        </div>
    );
};

export default Navbar;