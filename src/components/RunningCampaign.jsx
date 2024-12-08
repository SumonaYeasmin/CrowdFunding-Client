import { useEffect, useState } from "react";
import { Link } from "react-router-dom";


const RunningCampaign = () => {
    const [campaigns, setCampaigns] = useState([]);
    useEffect(() => {
        fetch('http://localhost:4000/runningCampaigns')
            .then(res => res.json())
            .then(data => {
                // console.log(data);
                setCampaigns(data)
            })
    }, [])
    return (
        <div className="bg-gray-100 py-10 ">
            <div className="container mx-auto px-4">
                <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">Running Campaigns</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {campaigns.map((campaign) => (
                        <div
                            key={campaign._id}
                            className="bg-white shadow-lg rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                        >
                            <div className="p-6">
                                <h2 className="text-xl font-semibold text-gray-800 mb-2">
                                    {campaign.title}
                                </h2>
                                <p className="text-gray-600">
                                    <strong>Amount:</strong> $ {campaign.amount}
                                </p>
                                <p className="text-gray-600">
                                    <strong>Campaign Type:</strong> {campaign.campaignType}
                                </p>
                                <p className="text-gray-600">
                                    <strong>Deadline:</strong>{" "}
                                    {new Date(campaign.deadline).toLocaleDateString()}
                                </p>
                                <Link to={`/campaign/${campaign._id}`}>
                                    <button
                                        className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors duration-200">See More</button>
                                </Link>

                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div >

    );
};

export default RunningCampaign;
