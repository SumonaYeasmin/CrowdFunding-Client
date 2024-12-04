

import React from "react";

const AddCampaign = () => {
    return (
        <div className="flex flex-col justify-center my-8 p-4 sm:p-6 md:p-8 lg:p-12 bg-white shadow-lg rounded-lg max-w-full sm:max-w-lg md:max-w-xl lg:max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 text-center text-gray-800">Add New Campaign</h2>
            <form className="space-y-4">
                {/* Image/Thumbnail Field */}
                <div>
                    <label for="image" className="block text-gray-700 text-sm md:text-base">
                        Image/Thumbnail URL
                    </label>
                    <input
                        type="url"
                        id="image"
                        className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter image URL"
                    />
                </div>

                {/* Campaign Title Field */}
                <div>
                    <label for="title" className="block text-gray-700 text-sm md:text-base">
                        Campaign Title
                    </label>
                    <input
                        type="text"
                        id="title"
                        className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter campaign title"
                    />
                </div>

                {/* Campaign Type Dropdown */}
                <div>
                    <label for="type" className="block text-gray-700 text-sm md:text-base">
                        Campaign Type
                    </label>
                    <select
                        id="type"
                        className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="personal">Personal Issue</option>
                        <option value="startup">Startup</option>
                        <option value="business">Business</option>
                        <option value="creative">Creative Ideas</option>
                    </select>
                </div>

                {/* Description Field */}
                <div>
                    <label for="description" className="block text-gray-700 text-sm md:text-base">
                        Description
                    </label>
                    <textarea
                        id="description"
                        className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter campaign description"
                        rows="4"
                    ></textarea>
                </div>

                {/* Minimum Donation Field */}
                <div>
                    <label for="donation" className="block text-gray-700 text-sm md:text-base">
                        Minimum Donation Amount
                    </label>
                    <input
                        type="number"
                        id="donation"
                        className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter minimum donation amount"
                    />
                </div>

                {/* Deadline Field */}
                <div>
                    <label for="deadline" className="block text-gray-700 text-sm md:text-base">
                        Deadline
                    </label>
                    <input
                        type="date"
                        id="deadline"
                        className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* User Email Field (Read-Only) */}
                <div>
                    <label for="email" className="block text-gray-700 text-sm md:text-base">
                        User Email
                    </label>
                    <input
                        type="email"
                        id="email"
                        className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg bg-gray-100 focus:outline-none"
                        value="user@example.com"
                        readOnly
                    />
                </div>

                {/* User Name Field (Read-Only) */}
                <div>
                    <label for="username" className="block text-gray-700 text-sm md:text-base">
                        User Name
                    </label>
                    <input
                        type="text"
                        id="username"
                        className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg bg-gray-100 focus:outline-none"
                        value="John Doe"
                        readOnly
                    />
                </div>

                {/* Add Button */}
                <button
                    type="button"
                    className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 md:py-3 rounded-lg transition duration-300"
                >
                    Add Campaign
                </button>
            </form>
        </div>
    );
};

export default AddCampaign;
