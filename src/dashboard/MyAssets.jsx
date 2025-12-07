import React from 'react';

const MyAssets = () => {
    return (
        <div>
            <div className="search-filter flex justify-between items-center mb-10">
                <div className="search">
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
                        <input type="search" required placeholder="Search Assets" />
                    </label>
                </div>
                <div className="filter-print flex gap-3">
                    <button className="btn btn-primary">Print</button>
                    <select defaultValue="Pick a color" className="select">
                        <option disabled={true}>Select Type</option>
                        <option>Refundable</option>
                        <option>Non Refundable</option>
                    </select>
                </div>
            </div>
            <div className="overflow-x-auto">
                <table className="table table-xs">
                    <thead>
                        <tr>
                            <th></th>
                            <th>Asset Image</th>
                            <th>Asset Name</th>
                            <th>Type</th>
                            <th>Company</th>
                            <th>Request Date</th>
                            <th>Approval Date</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <th>1</th>
                            <td>
                                <div className="avatar">
                                    <div className="mask mask-squircle h-12 w-12">
                                        <img
                                            src="https://img.daisyui.com/images/profile/demo/2@94.webp"
                                            alt="Avatar Tailwind CSS Component" />
                                    </div>
                                </div>
                            </td>
                            <td>Laptop</td>
                            <td>Returnable</td>
                            <td>AH Solutions</td>
                            <td>12 March 2024</td>
                            <td>15 March 2024</td>
                            <td><button className="btn btn-warning">Return</button></td>
                        </tr>

                    </tbody>

                </table>
            </div>
        </div>
    );
};

export default MyAssets;