import React, { useContext } from 'react';
import { AuthContext } from './AuthContext/AuthContext';

const Extra = () => {

    const { users } = useContext(AuthContext);
    console.log(users)

    if (!users) {
        return (
            <div className='text-center my-10 text-gray-500'>
                Loading user information...
            </div>
        );
    }

    return (
        <div className='md:max-w-10/12 mx-auto my-5 p-2 md:p-0 md:mb-30'>
            <h1 className='text-2xl md:text-4xl font-bold text-center my-3'>User Info</h1>
            <div className="card card-side  bg-base-100 shadow-sm">
                <figure>
                    <img
                     src={users.photoURL}
                        alt="Movie" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">{users.displayName}</h2>
                    <p> Email: {users.email}</p>
                    <p className='text-gray-500'>Create Time :{users.metadata.creationTime}</p>
                    <p className='text-gray-500'>Last Login Time: {users.metadata.lastSignInTime}</p>
                    
                </div>
            </div>
        </div>
    );
};

export default Extra;