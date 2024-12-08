import { Link, useLoaderData } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useState } from "react";

const AllCampaign = () => {
    const campaigns = useLoaderData();
    const [crowdFunding, setCrowdFunding] = useState(campaigns);

    // Sort Function
    const handleSort = (order) => {
        const sortedCrowdFunding = [...crowdFunding].sort((a, b) => {
            if (order === 'asc') {
                return a.amount - b.amount;
            } else if (order === 'desc') {
                return b.amount - a.amount;
            }
            return 0;
        });
        setCrowdFunding(sortedCrowdFunding);
    };

    return (
        <div className="my-12 px-4 md:px-8">
            <Helmet>
                <title>AllCampaign | Crowd Funding</title>
            </Helmet>

            <h2 className="text-4xl font-extrabold text-center mb-12 ">
                All Campaigns Data
            </h2>

            {/* Sort Buttons */}
            <div className="flex justify-end gap-4 mb-6">
                <button onClick={() => handleSort('asc')} className="bg-teal-500 hover:bg-teal-600 text-white py-2 text-sm md:text-base px-2 md:px-4 rounded"> Sort by Price (Low to High) </button>
                <button onClick={() => handleSort('desc')} className="bg-indigo-500 hover:bg-indigo-600 text-white py-2 text-sm md:text-base px-2 md:px-4 rounded" >Sort by Price (High to Low)</button>
            </div>

            <div className="overflow-x-auto bg-white shadow-lg rounded-lg p-6">
                <table className="table-auto w-full text-base md:text-lg border-collapse border border-gray-200">
                    {/* Table Head */}
                    <thead className="bg-gradient-to-r from-purple-500 to-blue-400 text-white text-[20px] uppercase font-bold">
                        <tr>
                            <th className="py-4 px-6 border-b">#</th>
                            <th className="py-4 px-6 border-b">Title</th>
                            <th className="py-4 px-6 border-b">Type</th>
                            <th className="py-4 px-6 border-b">Donation Amount</th>
                            <th className="py-4 px-6 border-b">Deadline</th>
                            <th className="py-4 px-6 border-b">Actions</th>
                        </tr>
                    </thead>

                    {/* Table Body */}
                    <tbody>
                        {crowdFunding.map((campaign, index) => (
                            <tr
                                key={campaign._id}
                                className={`hover:bg-gray-100 ${index % 2 === 0 ? "bg-gray-50" : "bg-white"
                                    }`}
                            >
                                <td className="py-3 px-6 text-center border-b">{index + 1}</td>
                                <td className="py-3 px-6 text-left border-b font-medium">{campaign.title}</td>
                                <td className="py-3 px-6 text-left border-b">{campaign.campaignType}</td>
                                <td className="py-3 px-6 text-center border-b text-green-600 font-semibold">
                                    $ {campaign.amount}
                                </td>
                                <td className="py-3 px-6 text-center border-b">
                                    {new Date(campaign.deadline).toLocaleDateString()}
                                </td>
                                <td className="py-3 px-6 text-center border-b">
                                    <Link
                                        to={`/campaign/${campaign._id}`}
                                        className="btn btn-sm bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold px-4 rounded hover:shadow-lg hover:opacity-90 transition duration-300 whitespace-nowrap"
                                    >
                                        See More
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AllCampaign;
