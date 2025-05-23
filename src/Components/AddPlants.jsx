import React, { useContext } from 'react';
import { AuthContext } from './AuthContext/AuthContext';
import Swal from 'sweetalert2';
import { Helmet } from 'react-helmet-async';

const AddPlants = () => {

    const { users } = useContext(AuthContext);

    if (!users) {
        return <div>loading....</div>
    }

    const handleAddPlant = e => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form)
        const plantData = Object.fromEntries(formData.entries());

        fetch('https://mango-server1.vercel.app/plants', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(plantData)
        })
            .then(res => res.json())
            .then(data => {
               if(data.insertedId){
                Swal.fire({
                    position: "top-end",
                    icon: "success",
                    title: "Plant Added Successfully",
                    showConfirmButton: false,
                    timer: 1500
                });
               }
            })

    }
    return (
        <div className='md:max-w-10/12 mx-auto bg-gray-500 p-3 py-10 rounded-2xl mb-20 mt-10'>
            <Helmet>
                <title>Mango/AddPlants</title>
            </Helmet>
            <h1 className='text-2xl font-bold text-white text-center mb-7'>Add plants</h1>
            <form onSubmit={handleAddPlant}>

                <div className='grid md:grid-cols-2 grid-cols-1 gap-6'>
                    <fieldset className="fieldset bg-gray-700 border-base-300 rounded-box  border p-4">
                        <label className='text-white' htmlFor="">Name</label>
                        <input type="text" className="input w-full"
                            name='name' placeholder="Plant Name" />
                    </fieldset>
                    <fieldset className="fieldset bg-gray-700 border-base-300 rounded-box  border p-4">
                        <label className='text-white' htmlFor="">Photo URL</label>
                        <input type="text" className="input w-full"
                            name='photo' placeholder="Photo URL" />
                    </fieldset>
                    <fieldset className="fieldset bg-gray-700 border-base-300 rounded-box  border p-4">
                        <label className='text-white' htmlFor="">Category</label>
                        <select
                            name="category"
                            id="category"
                            className="input w-full"
                            defaultValue=""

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
                            name='description' placeholder="Description" />
                    </fieldset>
                    <fieldset className="fieldset bg-gray-700 border-base-300 rounded-box  border p-4">
                        <label className='text-white' htmlFor="">Care Level</label>
                        <select
                            name="careLevel"
                            id="careLevel"
                            className="input w-full "
                            defaultValue=""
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
                            name='lastDate' placeholder="Last Date" />
                    </fieldset>
                    <fieldset className="fieldset bg-gray-700 border-base-300 rounded-box  border p-4">
                        <label className='text-white' htmlFor="">Next Watering Date </label>
                        <input type="date" className="input w-full"
                            name='nextDate' placeholder="Next Watering Date " />
                    </fieldset>
                    <fieldset className="fieldset bg-gray-700 border-base-300 rounded-box  border p-4">
                        <label className='text-white' htmlFor="">Health Status</label>
                        <input type="text" className="input w-full"
                            name='health' placeholder="Health Status" />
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
                <input className='w-full bg-black text-white py-1 mt-3 rounded-xl' type="submit" value="Add Plant" />
            </form>
        </div>
    );
};

export default AddPlants;