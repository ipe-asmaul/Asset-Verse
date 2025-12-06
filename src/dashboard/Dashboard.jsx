import React from 'react';
import { FaTrashAlt } from 'react-icons/fa';
import { FaPenToSquare } from 'react-icons/fa6';

const Dashboard = () => {
    return (
        <div>
            <div className="search-bar">
                <label className="input">
                    <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                        <g
                            strokeLinejoin="round"
                            strokeLinecap="round"
                            strokeWidth="2.5"
                            fill="none"
                            stroke="currentColor"
                        >
                            <circle cx="11" cy="11" r="8"></circle>
                            <path d="m21 21-4.3-4.3"></path>
                        </g>
                    </svg>
                    <input type="search" required placeholder="Search By Name" />
                </label>
            </div>
            <div className="overflow-x-auto">
                <table className="table table-zebra">
                    {/* head */}
                    <thead>
                        <tr>
                            <th></th>
                            <th>Image</th>
                            <th>Name</th>
                            <th>Type</th>
                            <th>Date Added</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* row 1 */}
                        <tr>
                            <th>1</th>
                            <td>            <div className="avatar">
                                <div className="mask mask-squircle h-12 w-12">
                                    <img
                                        src="https://img.daisyui.com/images/profile/demo/2@94.webp"
                                        alt="Avatar Tailwind CSS Component" />
                                </div>
                            </div>
                            </td>
                            <td>Laptop</td>
                            <td>Non-Refundable</td>
                            <td>23 March 2025</td>
                            <td>
                                <div className="flex gap-3 cursor-pointer">
                                    <button className='text-2xl text-blue-600 hover:text-blue-200'>
                                        <FaPenToSquare />
                                    </button>
                                    <button className='text-2xl text-red-600 hover:text-red-200'>
                                        <FaTrashAlt />
                                    </button>
                                </div>
                            </td>
                        </tr>

                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Dashboard;