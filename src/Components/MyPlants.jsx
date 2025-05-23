import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from './AuthContext/AuthContext';
import Swal from 'sweetalert2';
import { Link } from 'react-router';
import { Helmet } from 'react-helmet-async';

const MyPlants = () => {
    const { users } = useContext(AuthContext);

    const [plants, setPlants] = useState([]);

    useEffect(() => {
        if (users && users.email) {
            axios
                .get(`https://mango-server1.vercel.app/plants/user/${users.email}`)
                .then((res) => setPlants(res.data))
                .catch((err) => console.error(err));
        }
    }, [users]);

    console.log(plants)

    const handleDelete = (_id) => {
        console.log(_id)

        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {

                fetch(`https://mango-server1.vercel.app/plants/user/${_id}`, {
                    method: 'DELETE'
                })
                    .then(res => res.json())
                    .then(data => {
                        console.log(data)
                        if (data.deletedCount) {

                            Swal.fire({
                                title: "Deleted!",
                                text: "Your Plants has been deleted.",
                                icon: "success"
                            });

                            const remaining = plants.filter(pln => pln._id !== _id);
                            setPlants(remaining)
                        }
                    })




            }
        });
    }

    return (
        <div className='md:max-w-10/12 mx-auto p-3 bg-gray-100 rounded-2xl mb-10 pb-5 mt-5'>
            <Helmet>
                <title>Mango/MyPlants</title>
            </Helmet>
            <h1 className='text-2xl md:text-4xl font-bold text-center my-10'>You Added This Plants</h1>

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
                            <div className='space-x-1 space-y-2 md:space-x-5 md:space-y-3'>
                                <Link to={`/update/${plant._id}`}>
                                    <button className='py-1 px-2 rounded-sm bg-green-500 text-white'>Update</button>
                                </Link>

                                <button onClick={() => handleDelete(plant._id)} className='py-1 px-2 rounded-sm bg-red-500 text-white'>Delete</button>
                            </div>
                        </div>
                    </div>)
                }

            </div>


        </div>
    );
};

export default MyPlants;
