import { Link, useLoaderData } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const AllCampaign = () => {
    const campaigns = useLoaderData();

    return (
        <div className="my-12 px-4 md:px-8">
            <Helmet>
                <title>AllCampaign | Crowd Funding</title>
            </Helmet>

            <h2 className="text-4xl font-extrabold text-center mb-12 ">
                All Campaigns Data
            </h2>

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
                        {campaigns.map((campaign, index) => (
                            <tr
                                key={campaign._id}
                                className={`hover:bg-gray-100 ${
                                    index % 2 === 0 ? "bg-gray-50" : "bg-white"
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
                                        className="btn btn-sm bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold px-4 py-2 rounded hover:shadow-lg hover:opacity-90 transition duration-300"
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
