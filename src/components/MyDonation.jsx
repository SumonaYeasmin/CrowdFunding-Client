import { Helmet } from "react-helmet-async";
import { useLoaderData } from "react-router-dom";
import DonateCard from "./DonateCard";
import { useContext } from "react";
import { AuthContext } from "../providers/AuthProviders";

const MyDonation = () => {
    const {user} = useContext(AuthContext);
    const donationData = useLoaderData();
    // console.log(donationData);

    const myDonation = donationData.filter(donate => donate.email === user.email);
    // console.log(myDonation);

    return (
        <div className="container mx-auto px-4 py-8">
            <Helmet>
                <title>MyDonation | Crowd Funding</title>
            </Helmet>

            <h2 className="text-4xl font-bold text-center mb-8 text-gray-800">My Donation</h2>

            <div className="grid grdi-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {
                    myDonation.map(donation => <DonateCard key={donation._id} donation={donation}></DonateCard>)
                }
            </div>
        </div>
    );
};

export default MyDonation;
