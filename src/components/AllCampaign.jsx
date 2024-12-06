import { useLoaderData } from "react-router-dom";


const AllCampaign = () => {
    const lodedCampaigns = useLoaderData();
    return (
        <div>
            all campaign
        </div>
    );
};

export default AllCampaign;