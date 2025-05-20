import React from 'react';
import { FaFacebookSquare } from "react-icons/fa";
import { IoLogoYoutube } from "react-icons/io";
import { FaSquareInstagram } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa6";

const Footer = () => {
    return (
        <div className='bg-gray-400 md:py-20 py-8'>
            <div className='flex justify-center gap-1'>
                <img className='md:w-12 w-10 rounded-full' src="https://t4.ftcdn.net/jpg/03/56/84/45/240_F_356844515_opdXw8E0M4sUUQgK0zpJUr6Usijo1L4g.jpg" alt="" />

            <h1 className='md:text-5xl text-3xl font-bold my-auto'>Man<span className='text-amber-400'>Go</span></h1>
            </div>
            <div className='md:text-xl font-bold text-center my-5'>
               <a className='text-blue-500 underline' href="">Contact Info</a> <br />
               <a className='text-blue-500 underline' href="">Refund policy</a> <br />
               <a className='text-blue-500 underline' href="">About us</a>
            </div>
            <div className='flex justify-center  space-x-3'>
                
                <a target="_blank"
                 href="https://web.facebook.com/home.php"><FaFacebookSquare md:size={30} size={25} /></a>
                <a target="_blank"
                 href="https://www.youtube.com/"><IoLogoYoutube md:size={30} size={25}/></a>
                <a target="_blank" 
                href="https://www.instagram.com/"><FaSquareInstagram md:size={30} size={25}/></a>
                <a target="_blank"
                 href="https://www.linkedin.com/"><FaLinkedin md:size={30} size={25}/></a>
            </div>
        </div>
    );
};

export default Footer;