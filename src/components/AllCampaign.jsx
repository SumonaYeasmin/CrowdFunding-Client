import { useLoaderData } from "react-router-dom";
import MyCampaign from "./MyCampaign";
// import { useEffect, useState } from "react";


const AllCampaign = () => {
    const campaigns = useLoaderData();

    return (
        <div className="my-12">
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
                        {/* row 1 */}
                       {
                         campaigns.map((campaign, index)=> <tr key={campaign._id}>
                            <th>{index +1}</th>
                            <td>{campaign.title}</td>
                            <td>{campaign.campaignType}</td>
                            <td>{campaign.amount}</td>
                            <td>{campaign.deadline}</td>
                        </tr>)
                       }
                        {/* <tr>
                            <th>1</th>
                            <td>Cy Ganderton</td>
                            <td>Quality Control Specialist</td>
                            <td>Blue</td>
                        </tr> */}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AllCampaign;