import { Link, useLoaderData } from "react-router-dom";
// import MyCampaign from "./MyCampaign";
import { Helmet } from "react-helmet-async";



const AllCampaign = () => {
    const campaigns = useLoaderData();


    return (
        <div className="my-12">
            <Helmet>
                <title>AllCampaign| Crowd Funding</title>
            </Helmet>

            <h2 className="text-xl font-semibold text-center mb-5">All Campaigns Data-Table</h2>
            <div className="overflow-x-auto">
                <table className="table">
                    {/* head */}
                    <thead>
                        <tr>
                            <th></th>
                            <th>Title</th>
                            <th>Type</th>
                            <th>Donation Amount</th>
                            <th>Deadline</th>

                        </tr>
                    </thead>
                    <tbody>

                        {
                            campaigns.map((campaign, index) => <tr key={campaign._id}>
                                <th>{index + 1}</th>
                                <td>{campaign.title}</td>
                                <td>{campaign.campaignType}</td>
                                <td>{campaign.amount}</td>
                                <td>{campaign.deadline}</td>
                                <td>
                                    <Link to={`/campaign/${campaign._id}`} className="btn btn-sm btn-primary">See More</Link>
                                </td>
                            </tr>)
                        }

                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AllCampaign;