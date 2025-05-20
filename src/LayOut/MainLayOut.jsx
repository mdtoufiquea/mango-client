import React from 'react';
import { Outlet } from 'react-router';
import Home from '../Components/Home/Home';
import Footer from '../Components/Home/Footer';
import Navbar from '../Components/Home/Navbar';

const MainLayOut = () => {
    return (
        <div>
            <Navbar></Navbar>
           <Outlet></Outlet>
           <Footer></Footer>
        </div>
    );
};

export default MainLayOut;