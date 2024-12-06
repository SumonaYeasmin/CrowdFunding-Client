import { useLoaderData } from "react-router-dom";


const CampaignDetails = () => {
    const campaign = useLoaderData();
    return (
        <div className="max-w-4xl mx-auto my-10 px-4 md:px-6 lg:px-8">

            <div className="p-4 md:p-6 lg:p-8 bg-white shadow-md rounded-lg">
                <img
                    src={campaign.imgUrl}
                    alt={campaign.title}
                    className="w-full h-52 md:h-64 lg:h-80 object-cover rounded-lg mb-4"
                />
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6 text-center">
                    {campaign.title}
                </h2>
                <p className="text-sm md:text-base lg:text-lg mb-2">
                    <strong>Type:</strong> {campaign.campaignType}
                </p>
                <p className="text-sm md:text-base lg:text-lg mb-4">
                    <strong>Description:</strong> {campaign.description}
                </p>
                <p className="text-sm md:text-base lg:text-lg mb-2">
                    <strong>Minimum Donation:</strong> ${campaign.amount}
                </p>
                <p className="text-sm md:text-base lg:text-lg mb-2">
                    <strong>Deadline:</strong> {campaign.deadline}
                </p>

                <p className="text-sm md:text-base lg:text-lg">
                    <strong>Created by:</strong> {campaign.name} ({campaign.email})
                </p>
                <div className="text-center">
                    <button className="mt-4 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">Donate</button>
                </div>
            </div>
        </div>
    );
};

export default CampaignDetails;