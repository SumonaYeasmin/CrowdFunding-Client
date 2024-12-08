import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const RunningCampaign = () => {
    const [campaigns, setCampaigns] = useState([]);
    useEffect(() => {
        fetch('https://crowd-funding-server-pi.vercel.app/runningCampaigns')
            .then(res => res.json())
            .then(data => {
                // console.log(data);
                setCampaigns(data)
            })
    }, []);

    return (
        <div className=" py-10">
            <div className="container mx-auto px-4">
                <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">Running Campaigns</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {campaigns.map((campaign) => (
                        <div
                            key={campaign._id}
                            className="bg-gray-50 rounded-lg shadow-lg overflow-hidden transform transition hover:scale-105 hover:shadow-xl border"
                        >
                            {/* Image Section */}
                            <div className="h-52">
                                <img
                                    src={campaign.imgUrl}
                                    alt={campaign.title}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            {/* Content Section */}
                            <div className="p-6">
                                <h3 className="text-2xl font-bold text-gray-800 mb-3">{campaign.title}</h3>
                                <p className="text-gray-600 mb-2">
                                    <strong>Type:</strong> {campaign.campaignType}
                                </p>
                                <p className="text-gray-600 mb-2">
                                    <strong>Minimum Donation:</strong> ${campaign.amount}
                                </p>
                                <p className="text-gray-600 mb-2">
                                    <strong>Deadline:</strong> {campaign.deadline}
                                </p>
                            </div>

                            {/* Action Button */}
                            <div className="border-t-2 py-4 bg-gray-100 text-center">
                                <Link
                                    to={`/campaign/${campaign._id}`}
                                    className="text-white bg-blue-500 px-4 py-3 rounded-lg font-semibold hover:bg-blue-600 transition"
                                >
                                    View Details
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default RunningCampaign;
