import React from 'react';

const AddAsset = () => {
    return (
        <div>
            <div className="hero bg-base-200 min-h-screen">
                <div className="hero-content flex-col">
                    <div className="text-center lg:text-left">
                        <h1 className="text-3xl font-bold">Add Asset!</h1>

                    </div>
                    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                        <div className="card-body">
                            <fieldset className="fieldset">
                                <label className="label">Product Name</label>
                                <input type="text" className="input" placeholder="Product Name" />
                                <label className="label">Product Image</label>
                                <input type="file" className="file-input file-input-ghost" />
                                <label className="label">Product Quantity</label>
                                <input type="Number" className="input" placeholder="Product Quantity" />
                                <select defaultValue="Pick a Type" className="select">
                                    <option disabled={true}>Pick a Type</option>
                                    <option>Refundable</option>
                                    <option>Non-Refundable</option>
                                </select>
                                <span className="label">Required</span>

                                <button className="btn btn-neutral mt-4">Submit</button>
                            </fieldset>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AddAsset;