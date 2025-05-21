import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile } from 'firebase/auth';
import { auth } from '../../firebase.int';

const AuthProvider = ({children}) => {
    const [users, setUsers] = useState(null)


    const createUser = (email, password) => {
        return createUserWithEmailAndPassword(auth,email,password);
    }

    const signInUser = (email, password) => {
        return signInWithEmailAndPassword(auth,email,password);
    }

    useEffect(() => {
        const unSubscribe = onAuthStateChanged(auth, currentUser => {
            console.log('on auth state', currentUser);
            setUsers(currentUser);

        })
        return () => {
            unSubscribe();
        }
    }, [])

    const signOutUser = () => {
        return signOut(auth);

    } 

    const updateUser = (updateData) => {
        return updateProfile(auth.currentUser, updateData);
    }


    const userInfo = {
        users,
        setUsers,
        createUser,
        signInUser,
        signOutUser,
        updateUser,
        

    }



    return (
        <AuthContext value={userInfo}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;