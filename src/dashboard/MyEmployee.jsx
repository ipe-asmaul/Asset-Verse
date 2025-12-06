import React from 'react';
import Swal from 'sweetalert2';

const MyEmployee = () => {
    const removeFromTeam = () => {
        Swal.fire({
            title: "Do you want to remove the team member?",
            showDenyButton: true,
            confirmButtonText: "Remove",
            denyButtonText: `Cancel`
        }).then((result) => {
            if (result.isConfirmed) {
                Swal.fire('Removed Member');
            } else if (result.isDenied) {
                Swal.fire('Operation Cancelled');
            }
        });
    }
    return (
        <div>
            <h3 className="text-2xl font-semibold mb-3">Employees (3/5)</h3>
            <div className="overflow-x-auto">
                <table className="table">
                    {/* head */}
                    <thead>
                        <tr>
                            <th></th>
                            <th>Profile Image</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Join Date</th>
                            <th>Assets Count</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* row 1 */}
                        <tr>
                            <th>1</th>
                            <td>Jhon Doe</td>
                            <td>Jhon Doe</td>
                            <td>jhon@doe.com</td>
                            <td>10 March 2025</td>
                            <td>3</td>
                            <td>
                                <div className="btn-group flex gap-2">
                                    <button className="btn btn-error" onClick={()=> removeFromTeam()}>Remove From Team</button>
                                </div>
                            </td>
                        </tr>

                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MyEmployee;