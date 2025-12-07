import React from 'react';

const Profile = () => {
    return (
        <div>
            <div className="card lg:card-side bg-base-100 shadow-sm">
                <figure>
                    <img
                        src="https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp"
                        alt="Album" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">Profile</h2>
                  <fieldset className="fieldset">
                                <label className="label">Name</label>
                                <input type="text" className="input" placeholder="Full Name" defaultValue={'Jhon Doe'}/>
                                <label className="label">Email</label>
                                <input type="email" className="input" placeholder="Email" defaultValue={'jhon@doe.com'}  readOnly/>
                                <label className="label">Profile Picture</label>
                                <input type="file" className="file-input file-input-ghost" />
                                <label className="label">Date of Birth</label>
                                <input type="date" className="input" placeholder="Birthday" />
                                <button className="btn btn-primary mt-4 w-fit">Update</button>
                            </fieldset>
                </div>
            </div>
        </div>
    );
};

export default Profile;