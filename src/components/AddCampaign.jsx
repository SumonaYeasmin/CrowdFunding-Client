import React, { useContext } from "react";
import { Helmet } from "react-helmet-async";
import { toast } from "react-toastify";
import { AuthContext } from "../providers/AuthProviders";

const AddCampaign = () => {
    const { user } = useContext(AuthContext);

    const handleSubmit = (e) => {
        e.preventDefault();
        const imgUrl = e.target.imgUrl.value;
        const title = e.target.title.value;
        const campaignType = e.target.campaignType.value;
        const description = e.target.description.value;
        const amount = e.target.amount.value;
        const deadline = e.target.deadline.value;
        const email = e.target.email.value;
        const name = e.target.name.value;

        const newCampaign = { imgUrl, title, campaignType, description, amount, deadline, email, name };
        // console.log(newCampaign);

        // Save new user info to the database
        fetch("https://crowd-funding-server-pi.vercel.app/allCampaings", {
            method: "POST",
            headers: {
                "content-type": "application/json",
            },
            body: JSON.stringify(newCampaign),
        })
            .then((res) => res.json())
            .then((data) => {
                if (data.insertedId) {
                    toast.success("Campaign created successfully in the database!");
                }
            })
            .catch((error) => {
                toast.error(`Failed to create campaign: ${error.message}`);
            });
    };

    return (
        <div className="flex flex-col justify-center my-8 p-4 sm:p-6 md:p-8 lg:p-12 bg-white shadow-lg rounded-lg max-w-full sm:max-w-lg md:max-w-xl lg:max-w-2xl mx-auto">
            <Helmet>
                <title>AddCampaign | Crowd Funding</title>
            </Helmet>

            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 text-center text-gray-800">Add New Campaign</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Image/Thumbnail Field */}
                <div>
                    <label htmlFor="image" className="block text-gray-700 text-sm md:text-base">
                        Image/Thumbnail URL
                    </label>
                    <input
                        type="text"
                        name="imgUrl"
                        id="image"
                        required
                        className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter image URL"
                    />
                </div>

                {/* Campaign Title Field */}
                <div>
                    <label htmlFor="title" className="block text-gray-700 text-sm md:text-base">
                        Campaign Title
                    </label>
                    <input
                        type="text"
                        name="title"
                        id="title"
                        required
                        className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter campaign title"
                    />
                </div>

                {/* Campaign Type Dropdown */}
                <div>
                    <label htmlFor="type" className="block text-gray-700 text-sm md:text-base">
                        Campaign Type
                    </label>
                    <select
                        id="type"
                        name="campaignType"
                        required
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
                    <label htmlFor="description" className="block text-gray-700 text-sm md:text-base">
                        Description
                    </label>
                    <textarea  id="description"  name="description" required className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter campaign description" rows="4"
                    ></textarea>
                </div>

                {/* Minimum Donation Field */}
                <div>
                    <label htmlFor="donation" className="block text-gray-700 text-sm md:text-base">
                        Minimum Donation Amount
                    </label>
                    <input type="number" name="amount"   id="donation" required min="1" className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter minimum donation amount"
                    />
                </div>

                {/* Deadline Field */}
                <div>
                    <label htmlFor="deadline" className="block text-gray-700 text-sm md:text-base">
                        Deadline
                    </label>
                    <input type="date" name="deadline" id="deadline" required
                        className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* User Email Field (Read-Only) */}
                <div>
                    <label htmlFor="email" className="block text-gray-700 text-sm md:text-base">
                        User Email
                    </label>
                    <input type="email"  name="email" id="email" required className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg bg-gray-100 focus:outline-none" value={user?.email} readOnly
                    />
                </div>

                {/* User Name Field (Read-Only) */}
                <div>
                    <label htmlFor="username" className="block text-gray-700 text-sm md:text-base">
                        User Name
                    </label>
                    <input type="text" name="name" id="username" required className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg bg-gray-100 focus:outline-none" value={user?.displayName} readOnly
                    />
                </div>

                {/* Add Button */}
                <button type="submit" className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 md:py-3 rounded-lg transition duration-300"
                >
                    Add Campaign
                </button>
            </form>
        </div>
    );
};

export default AddCampaign;
