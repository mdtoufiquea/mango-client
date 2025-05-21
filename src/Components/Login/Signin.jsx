import React, { useContext, useState } from 'react';
import { AuthContext } from '../AuthContext/AuthContext';
import { Link } from 'react-router';

const Signin = () => {


    const {signInUser} = useContext(AuthContext)
    const [error, setError] = useState(null)

    const handleLogin = e => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        console.log(email, password)


        signInUser(email,password)
        .then(result => {
            console.log(result)
            setError('')
        }).catch(error => {
            console.log(error)
            setError(error.message)
        })
    }
    return (
       
                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl mx-auto md:mt-40 md:mb-60 mb-25 mt-10">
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
                         <p>You have no Account please <Link to='/register'><span className='text-blue-500 underline'>SignUp</span></Link></p>
                    </div>
                </div>
    );
};

export default Signin;