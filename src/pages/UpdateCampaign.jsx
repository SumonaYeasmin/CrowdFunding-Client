import React, { useContext } from 'react';
import { Helmet } from 'react-helmet-async';
import { AuthContext } from '../providers/AuthProviders';
import { useLoaderData } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Result } from 'postcss';

const UpdateCampaign = () => {

    const { user } = useContext(AuthContext);
    const lodadedCampaign = useLoaderData();
    // console.log(lodadedCampaign);
    const { _id, imgUrl, amount, deadline, campaignType, description, email, name, title } = lodadedCampaign;

    const handleUpdated = e => {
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


        fetch(`https://crowd-funding-server-pi.vercel.app/allCampaings/${_id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newCampaign)
        })
            .then(res => res.json())
            .then(data => {
                // console.log(data);
                if (data.modifiedCount > 0) {
                    toast.success('Campaign updated successfully!')
                }
            })
            .catch(error => {
                toast.error(`Failed to update campaign: ${error.message}`)
            })
    }



    return (
        <div>
            <div className="flex flex-col justify-center my-8 p-4 sm:p-6 md:p-8 lg:p-12 bg-white shadow-lg rounded-lg max-w-full sm:max-w-lg md:max-w-xl lg:max-w-2xl mx-auto">
                <Helmet>
                    <title>Update Campaign | Crowd Funding</title>
                </Helmet>

                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 text-center text-gray-800">Add New Campaign</h2>
                <form onSubmit={handleUpdated} className="space-y-4">
                    {/* Image/Thumbnail Field */}
                    <div>
                        <label htmlFor="image" className="block text-gray-700 text-sm md:text-base">
                            Image/Thumbnail URL
                        </label>
                        <input type="text" name="imgUrl" id="image" className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter image URL" defaultValue={imgUrl} />
                    </div>

                    {/* Campaign Title Field */}
                    <div>
                        <label htmlFor="title" className="block text-gray-700 text-sm md:text-base">
                            Campaign Title
                        </label>
                        <input type="text" name="title" id="title" className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter campaign title" defaultValue={title} />
                    </div>

                    {/* Campaign Type Dropdown */}
                    <div>
                        <label htmlFor="type" className="block text-gray-700 text-sm md:text-base">
                            Campaign Type
                        </label>
                        <select id="type" name="campaignType" className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" defaultValue={campaignType} >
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
                        <textarea id="description" name="description" className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter campaign description" rows="4" defaultValue={description} ></textarea>
                    </div>

                    {/* Minimum Donation Field  */}

                    <div>
                        <label htmlFor="donation" className="block text-gray-700 text-sm md:text-base">
                            Minimum Donation Amount
                        </label>
                        <input type="number" name="amount" id="donation" className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter minimum donation amount" defaultValue={amount} />
                    </div>

                    {/* Deadline Field */}
                    <div>
                        <label htmlFor="deadline" className="block text-gray-700 text-sm md:text-base">Deadline </label>
                        <input type="date" name="deadline" id="deadline" className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" defaultValue={deadline} />
                    </div>

                    {/* User Email Field (Read-Only) */}
                    <div>
                        <label htmlFor="email" className="block text-gray-700 text-sm md:text-base"> User Email </label>
                        <input type="email" name="email" id="email" className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg bg-gray-100 focus:outline-none" value={user?.email} readOnly defaultValue={email} />
                    </div>

                    {/* User Name Field (Read-Only) */}
                    <div>
                        <label htmlFor="username" className="block text-gray-700 text-sm md:text-base"> User Name </label>
                        <input type="text" name="name" id="username" className="w-full px-3 py-2 md:px-4 md:py-3 border border-gray-300 rounded-lg bg-gray-100 focus:outline-none" value={user?.displayName} readOnly defaultValue={name} />
                    </div>

                    {/* Add Button */}
                    <button className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 md:py-3 rounded-lg transition duration-300"
                    > Updated Campaign </button>
                </form>
            </div>
        </div>
    );

}
export default UpdateCampaign;