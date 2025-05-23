import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLoaderData } from 'react-router';

const PlantsDetails = () => {
    const plant = useLoaderData();
    console.log(plant)
    return (
        <div className='p-2'>
          <Helmet>
            <title>Mango/PlantDetails</title>
          </Helmet>
          <div className="max-w-sm rounded-2xl overflow-hidden shadow-lg bg-white border border-gray-200 p-4 hover:shadow-xl transition duration-300 mx-auto md:my-20 my-5 ">
      <img className="w-full h-full object-cover rounded-xl" src={plant.photo} alt={plant.name} />
      <div className="mt-4 space-y-1">
        <h2 className="text-xl font-semibold text-gray-800">{plant.name}</h2>
        <p className="text-sm text-gray-600 italic">By: {plant.yourName}</p>
        <p className="text-sm text-gray-500">Email: {plant.email}</p>
        <p className="text-sm text-gray-700">{plant.description}</p>
        <div className="flex flex-wrap gap-2 mt-2">
          <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">Health: {plant.health}</span>
          <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">Care: {plant.careLevel}</span>
          <span className="bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-0.5 rounded">Category: {plant.category}</span>
        </div>
        <div className="text-sm text-gray-500 mt-3">
          <p>Next Watering: <span className="font-medium text-gray-700">{plant.nextDate}</span></p>
          <p>Last Watered: <span className="font-medium text-gray-700">{plant.lastDate}</span></p>
        </div>
      </div>
    </div>
        </div>
    );
};

export default PlantsDetails;