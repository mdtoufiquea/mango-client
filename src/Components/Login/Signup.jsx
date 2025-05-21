import React, { useContext, useState } from 'react';
import { AuthContext } from '../AuthContext/AuthContext';
import { Link } from 'react-router';

const Signup = () => {

    const { createUser,setUsers, updateUser } = useContext(AuthContext)

    const [error, setError] = useState(null)
    const handleRegister = e => {
        e.preventDefault();

        const name = e.target.name.value;
        const photo = e.target.photo.value;
        const email = e.target.email.value;
        const password = e.target.password.value;
        console.log(name, photo, email, password,)

        createUser(email, password)
            .then(result => {
                const user = (result.user)
                updateUser({displayName:name,photoURL:photo }).then(() => {
                     setUsers({...user, displayName:name,photoURL:photo})
                }).catch(error => {
                    console.log(error)
                    setUsers(user)
                })
               

                setError('')
            }).catch(error => {
                console.log(error)
                setError(error.message)
            })
    }
    return (
        <div>
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl mx-auto md:mt-40 md:mb-60 mb-25 mt-10">
                <h1 className="text-3xl font-bold text-center">Sign Up now!</h1>

                <div className="card-body">
                    <form onSubmit={handleRegister} className="fieldset">
                        <label className="label">Name</label>
                        <input type="text" className="input" placeholder="Name"
                            name='name'
                            required />
                        <label className="label">Photo URL</label>
                        <input type="text" className="input" placeholder="Photo URL"
                            name='photo'
                            required />
                        <label className="label">Email</label>
                        <input type="email" className="input" placeholder="Email"
                            name='email'
                            required />
                        <label className="label">Password</label>
                        <label className="input validator">
                            <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                <g
                                    strokeLinejoin="round"
                                    strokeLinecap="round"
                                    strokeWidth="2.5"
                                    fill="none"
                                    stroke="currentColor"
                                >
                                    <path
                                        d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"
                                    ></path>
                                    <circle cx="16.5" cy="7.5" r=".5" fill="currentColor"></circle>
                                </g>
                            </svg>
                            <input
                                type="password"
                                required
                                placeholder="Password"
                                name='password'
                                minlength="8"
                                pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
                                title="Must be more than 8 characters, including number, lowercase letter, uppercase letter"
                            />
                        </label>
                        <p className="validator-hint hidden">
                            Must be more than 8 characters, including
                            <br />At least one number <br />At least one lowercase letter <br />At least one uppercase letter
                        </p>
                        <div><a className="link link-hover">Forgot password?</a></div>
                        <p className='text-red-500'>{error}</p>
                        <button className="btn btn-neutral mt-4">Sign Up</button>


                    </form>
                    <p>You have Already an Account please <Link to='/login'><span className='text-blue-500 underline'>Sign In</span></Link></p>
                </div>
            </div>
        </div>
    );
};

export default Signup;