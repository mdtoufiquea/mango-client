import React, { useEffect, useState } from 'react';
import axios from 'axios';

const NewPlants = () => {

    const [plants, setPlants] = useState([]);
    console.log(plants)

    useEffect(() => {
        axios.get('https://mango-server1.vercel.app/plants/latest')
            .then(res => setPlants(res.data))
            .catch(err => console.error(err));
    }, []);

    return (
        <div className='md:max-w-10/12 mx-auto p-3 bg-gray-100 rounded-2xl mb-10 pb-5'>
             <h1 className='text-2xl md:text-4xl font-bold text-center my-10'>Last added New Plants</h1>

            <div className='grid md:grid-cols-2 gap-6'>

                {
                    plants.map(plant => <div key={plant._id} className="card card-side bg-gray-300 grid grid-cols-5 shadow-sm ">
                        <figure className='col-span-2'>
                            <img className='w-full'
                                src={plant.photo}
                                alt="Movie" />
                        </figure>
                        <div className="card-body col-span-3">
                            <h2 className="card-title">{plant.name}</h2>
                            <p>{plant.description}</p>
                            <p>Add User Name: {plant.yourName}</p>
                        </div>
                    </div>)
                }

            </div>


        </div>
    );
};

export default NewPlants;