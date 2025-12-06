import React from 'react';
import Swal from 'sweetalert2';

const AllAssetRequests = () => {
    const approveAction = () => {
        Swal.fire({
            title: "Do you want to approve the asset?",
            showDenyButton: true,
            confirmButtonText: "Approve",
            denyButtonText: `Cancel`
        }).then((result) => {
            if (result.isConfirmed) {
                Swal.fire('Approve Asset');
            } else if (result.isDenied) {
                Swal.fire('Cancel');
            }
        });
    }
    const rejectAction = () =>{
         Swal.fire({
            title: "Do you want to reject the asset?",
            showDenyButton: true,
            confirmButtonText: "Approve",
            denyButtonText: `Cancel`
        }).then((result) => {
            if (result.isConfirmed) {
                Swal.fire('Reject Asset');
            } else if (result.isDenied) {
                Swal.fire('Cancel');
            }
        });
    }
    return (
        <div>
            <h3 className="text-2xl font-semibold mb-3">Asset Requests</h3>
            <div className="overflow-x-auto">
                <table className="table">
                    {/* head */}
                    <thead>
                        <tr>
                            <th></th>
                            <th>Employee</th>
                            <th>Asset</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* row 1 */}
                        <tr>
                            <th>1</th>
                            <td>Jhon Doe</td>
                            <td>HeadPhone</td>
                            <td>10 March 2025</td>
                            <td>Pending</td>
                            <td>
                                <div className="btn-group flex gap-2">
                                    <button className="btn btn-success" onClick={() => approveAction()}>Approve</button>
                                    <button className="btn btn-error" onClick={() => rejectAction()}>Reject</button>
                                </div>
                            </td>
                        </tr>

                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AllAssetRequests;