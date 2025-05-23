import React, { useContext, useState } from 'react';
import { AuthContext } from '../AuthContext/AuthContext';
import { Link, useNavigate } from 'react-router';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth } from '../../firebase.int';
import Swal from 'sweetalert2';
import { Helmet } from 'react-helmet-async';

const Signin = () => {

    const navigate = useNavigate();
    const { signInUser, setUsers } = useContext(AuthContext)
    const [error, setError] = useState(null)

    const provider = new GoogleAuthProvider();

    const handleLogin = e => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        console.log(email, password)


        signInUser(email, password)
            .then(result => {
                console.log(result.user)
                setError('')
                Swal.fire({
                    position: "top-end",
                    icon: "success",
                    title: "Sign In Successfully",
                    showConfirmButton: false,
                    timer: 1500
                });
                navigate('/')
            }).catch(error => {
                console.log(error)
                setError(error.message)
            })
    }

    const handleGoogle = () => {
        signInWithPopup(auth, provider)
            .then(result => {
                console.log(result.user)
                setError('')
                setUsers(result.user)

                Swal.fire({
                    position: "top-end",
                    icon: "success",
                    title: "Sign In Successfully",
                    showConfirmButton: false,
                    timer: 1500
                });
                navigate('/')
            }).catch(error => {
                console.log(error)
                setError(error.message)
            })

    }
    return (

        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl mx-auto md:mt-40 md:mb-60 mb-25 mt-10">
            <Helmet>
                <title>Mango/login</title>
            </Helmet>
            <h1 className="text-3xl font-bold text-center">Sign In now!</h1>

            <div className="card-body">
                <form onSubmit={handleLogin} className="fieldset">
                    <label className="label">Email</label>
                    <input type="email" className="input" placeholder="Email"
                        name='email'
                        required />
                    <label className="label">Password</label>
                    <input type="password" className="input" placeholder="Password"
                        name='password'
                        required />
                    <div><a className="link link-hover">Forgot password?</a></div>
                    <p className='text-red-500'>{error}</p>
                    <button className="btn btn-neutral mt-4">Sign In</button>
                </form>
                <button onClick={handleGoogle} className="btn bg-white text-black border-[#e5e5e5]">
                    <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                    Login with Google
                </button>

                <p>You have no Account please <Link to='/register'><span className='text-blue-500 underline'>SignUp</span></Link></p>
            </div>
        </div>
    );
};

export default Signin;