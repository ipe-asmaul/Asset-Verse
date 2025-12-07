import React from 'react';

const MyTeams = () => {
    return (
        <div>
            {/* name of each tab group should be unique */}
            <div className="tabs tabs-border">
                <input type="radio" name="my_tabs_2" className="tab" aria-label="AH Solutions" defaultChecked />

                <div className="tab-content border-base-300 bg-base-100 p-10">
                    <div className="cards grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mx-auto container md:w-fit">
                        <div className="card bg-base-100 w-96 shadow-sm">
                            <figure>
                                <img
                                    src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                                    alt="Shoes" />
                            </figure>
                            <div className="card-body">
                                <h2 className="card-title">Jhon Doe</h2>
                                <p>jhon@doe.com</p>
                                <p>Senior Developer</p>
                                <div className="card-actions justify-end">
                                </div>
                            </div>
                        </div>
                        <div className="card bg-base-100 w-96 shadow-sm">
                            <figure>
                                <img
                                    src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                                    alt="Shoes" />
                            </figure>
                            <div className="card-body">
                                <h2 className="card-title">Jhon Doe</h2>
                                <p>jhon@doe.com</p>
                                <p>Senior Developer</p>
                                <div className="card-actions justify-end">
                                </div>
                            </div>
                        </div>
                        <div className="card bg-base-100 w-96 shadow-sm">
                            <figure>
                                <img
                                    src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                                    alt="Shoes" />
                            </figure>
                            <div className="card-body">
                                <h2 className="card-title">Jhon Doe</h2>
                                <p>jhon@doe.com</p>
                                <p>Senior Developer</p>
                                <div className="card-actions justify-end">
                                </div>
                            </div>
                        </div>
                        <div className="card bg-base-100 w-96 shadow-sm">
                            <figure>
                                <img
                                    src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                                    alt="Shoes" />
                            </figure>
                            <div className="card-body">
                                <h2 className="card-title">Jhon Doe</h2>
                                <p>jhon@doe.com</p>
                                <p>Senior Developer</p>
                                <div className="card-actions justify-end">
                                </div>
                            </div>
                        </div>
                        <div className="card bg-base-100 w-96 shadow-sm">
                            <figure>
                                <img
                                    src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                                    alt="Shoes" />
                            </figure>
                            <div className="card-body">
                                <h2 className="card-title">Jhon Doe</h2>
                                <p>jhon@doe.com</p>
                                <p>Senior Developer</p>
                                <div className="card-actions justify-end">
                                </div>
                            </div>
                        </div>
                    </div>


                </div>

                <input type="radio" name="my_tabs_2" className="tab" aria-label="Tab 2" />
                <div className="tab-content border-base-300 bg-base-100 p-10">Tab content 2</div>

                <input type="radio" name="my_tabs_2" className="tab" aria-label="Tab 3" />
                <div className="tab-content border-base-300 bg-base-100 p-10">Tab content 3</div>
            </div>
        </div>
    );
};

export default MyTeams;