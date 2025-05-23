import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useLoaderData } from 'react-router';

const AllPlants = () => {
    const plants = useLoaderData()
    console.log(plants)
    return (
        <div className='md:max-w-10/12 mx-auto'>
            <Helmet>
                <title>Mango/AllPlants</title>
            </Helmet>
            <h1 className='text-2xl font-bold text-center'>All Plants Here</h1>
            {

            }

            <div className="overflow-x-auto">
                <table className="table">
                    {/* head */}
                    <thead>
                        <tr>
                            <th>
                                <label>
                                    No
                                </label>
                            </th>
                            <th> Plant Name</th>
                            <th>Cate/date</th>
                            <th>User Name</th>
                            <th>details</th>
                        </tr>
                    </thead>
                    <tbody>
                       
                       {
                        plants.map((plant, index)=>  <tr key={index}>
                            <th>
                                <label>
                                    {index + 1}
                                </label>
                            </th>
                            <td>
                                <div className="flex items-center gap-3">
                                    <div className="avatar">
                                        <div className="mask mask-squircle h-12 w-12">
                                            <img
                                                src={plant.photo}
                                                alt="Avatar Tailwind CSS Component" />
                                        </div>
                                    </div>
                                    <div>
                                        <div className="font-bold">{plant.name}</div>
                                        <div className="text-sm opacity-50">Category:{plant.category}</div>
                                    </div>
                                </div>
                            </td>
                            <td>
                                <h1>CareLevel: {plant.careLevel}</h1>
                                <span className="text-gray-500">Add Date:{plant.lastDate}</span>
                            </td>
                            <td>Add User Name<br /> <span>{plant.yourName}</span></td>
                            <th>
                                <Link to={`/details/${plant._id}`}>
                                <button className="btn btn-ghost btn-xs">details</button>
                                </Link>
                                
                            </th>
                        </tr>
)
                       }


                    </tbody>

                </table>
            </div>

        </div>
    );
};

export default AllPlants;