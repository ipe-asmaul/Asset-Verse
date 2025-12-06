import React from 'react';

const UpgradePlanes = () => {
    const packages = [
        {
            name: "Basic",
            employeeLimit: 5,
            price: 5,
            features: ["Asset Tracking", "Employee Management", "Basic Support"]
        },
        {
            name: "Standard",
            employeeLimit: 10,
            price: 8,
            features: ["All Basic features", "Advanced Analytics", "Priority Support"]
        },
        {
            name: "Premium",
            employeeLimit: 20,
            price: 15,
            features: ["All Standard features", "Custom Branding", "24/7 Support"]
        }
    ]

    return (
        <div>
            <div className="price-card-group h-min-screen flex items-center justify-center gap-10">
                {
                    packages.map((el, i) => {
                        return (
                            <div className="card w-96 bg-base-100 shadow-sm" key={i}>
                                <div className="card-body">
                                    <span className="badge badge-xs badge-warning">{el.employeeLimit} Members</span>
                                    <div className="flex justify-between">
                                        <h2 className="text-3xl font-bold">{el.name}</h2>
                                        <span className="text-xl">${el.price}/mo</span>
                                    </div>
                                    <ul className="mt-6 flex flex-col gap-2 text-xs">
                                        {
                                            el.features.map((item, i) => {
                                                return (
                                                    <li key={i}>
                                                        <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                                        <span>{item}</span>
                                                    </li>
                                                )
                                            })
                                        }

                                    </ul>
                                    <div className="mt-6">
                                        <button className="btn btn-primary hover:btn-success btn-block">Update</button>
                                    </div>
                                </div>
                            </div>
                        )
                    })
                }

            </div>
        </div>
    );
};

export default UpgradePlanes;