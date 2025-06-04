import React, { useContext } from 'react';
import {  useLoaderData } from 'react-router';
import { AuthContext } from './AuthContext/AuthContext';
import Swal from 'sweetalert2';
import { Helmet } from 'react-helmet-async';

const UpdatePlants = () => {
    const { users } = useContext(AuthContext)
    const plant = useLoaderData()
    console.log(plant)
    if (!users) {
        return <div>loading....</div>
    }

    const handleUpdate = e => {
        e.preventDefault();
        const form = e.target;
        const formdata = new FormData(form);
        const updatePlant = Object.fromEntries(formdata.entries());
        console.log(updatePlant)

        fetch(`https://mango-server1.vercel.app/plants/user/${plant._id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updatePlant)
        })
            .then(res => res.json())
            .then(data => {
                if (data.modifiedCount) {
                    Swal.fire({
                        position: "top-end",
                        icon: "success",
                        title: " Plants Updated Successfully ",
                        showConfirmButton: false,
                        timer: 1500
                    });
                }
            })

    }
    return (
        <div className='md:max-w-10/12 mx-auto bg-gray-500 p-3 py-10 rounded-2xl mb-20 mt-10'>
            <Helmet>
                <title>Mango/PlantsUpdate</title>
            </Helmet>
            <h1 className='text-2xl font-bold text-white text-center mb-7'>Update plants</h1>
            <form onSubmit={handleUpdate}>

                <div className='grid md:grid-cols-2 grid-cols-1 gap-6'>
                    <fieldset className="fieldset bg-gray-700 border-base-300 rounded-box  border p-4">
                        <label className='text-white' htmlFor="">Name</label>
                        <input type="text" className="input w-full"
                            name='name'
                            defaultValue={plant.name} placeholder="Plant Name" />
                    </fieldset>
                    <fieldset className="fieldset bg-gray-700 border-base-300 rounded-box  border p-4">
                        <label className='text-white' htmlFor="">Photo URL</label>
                        <input type="text" className="input w-full"
                            name='photo'
                            defaultValue={plant.photo} placeholder="Photo URL" />
                    </fieldset>
                    <fieldset className="fieldset bg-gray-700 border-base-300 rounded-box  border p-4">
                        <label className='text-white' htmlFor="">Category</label>
                        <select
                            name="category"
                            defaultValue={plant.category}
                            id="category"
                            className="input w-full"


                        >
                            <option value="" disabled> Select category 🢃</option>
                            <option value="Succulent">Succulent</option>
                            <option value="Fern">Fern</option>
                            <option value="Flowering">Flowering</option>

                        </select>
                    </fieldset>
                    <fieldset className="fieldset bg-gray-700 border-base-300 rounded-box  border p-4">
                        <label className='text-white' htmlFor="">Description</label>
                        <input type="text" className="input w-full"
                            name='description'
                            defaultValue={plant.description} placeholder="Description" />
                    </fieldset>
                    <fieldset className="fieldset bg-gray-700 border-base-300 rounded-box  border p-4">
                        <label className='text-white' htmlFor="">Care Level</label>
                        <select
                            name="careLevel"
                            defaultValue={plant.careLevel}
                            id="careLevel"
                            className="input w-full "
                            required
                        >
                            <option value="" disabled>Select Care Level 🢃</option>
                            <option value="Easy">Easy</option>
                            <option value="Moderate">Moderate</option>
                            <option value="Difficult">Difficult</option>
                        </select>
                    </fieldset>
                    <fieldset className="fieldset bg-gray-700 border-base-300 rounded-box  border p-4">
                        <label className='text-white' htmlFor="">Last Watered Date</label>
                        <input type="date" className="input w-full"
                            name='lastDate'
                            defaultValue={plant.lastDate} placeholder="Last Date" />
                    </fieldset>
                    <fieldset className="fieldset bg-gray-700 border-base-300 rounded-box  border p-4">
                        <label className='text-white' htmlFor="">Next Watering Date </label>
                        <input type="date" className="input w-full"
                            name='nextDate'
                            defaultValue={plant.nextDate} placeholder="Next Watering Date " />
                    </fieldset>
                    <fieldset className="fieldset bg-gray-700 border-base-300 rounded-box  border p-4">
                        <label className='text-white' htmlFor="">Health Status</label>
                        <input type="text" className="input w-full"
                            name='health'
                            defaultValue={plant.health} placeholder="Health Status" />
                    </fieldset>
                    <fieldset className="fieldset bg-gray-700 border-base-300 rounded-box  border p-4">
                        <label className='text-white' htmlFor="">Your Email</label>
                        <input type="email" className="input w-full"
                            name='email'
                            readOnly
                            defaultValue={users.email} placeholder="Email" />
                    </fieldset>
                    <fieldset className="fieldset bg-gray-700 border-base-300 rounded-box  border p-4">
                        <label className='text-white' htmlFor="">Your name</label>
                        <input type="text" className="input w-full"
                            name='yourName'
                            readOnly
                            defaultValue={users.displayName} placeholder="Your Name" />
                    </fieldset>
                </div>
                <input className='w-full bg-black text-white py-1 mt-3 rounded-xl' type="submit" value="Update Plants" />
            </form>
        </div>
    );
};

export default UpdatePlants;