import React from 'react';
import { Link } from 'react-router';

const Error = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-gray-800 p-4">
      <img
        src="https://miro.medium.com/v2/resize:fit:640/format:webp/1*YWUpnY_zNbSfK62GSJIBbw.png" 
        alt="404"
        className="w-72 md:w-96 mb-8"
      />
      <h1 className="text-5xl font-bold mb-4">Oops! Page not found</h1>
      <p className="text-lg text-center max-w-md mb-6">
        The page you're looking for doesn’t exist or has been moved.
      </p>
      <Link to="/" className="btn btn-primary bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition">
        Go to Home
      </Link>
    </div>
    );
};

export default Error;