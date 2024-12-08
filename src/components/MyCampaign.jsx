import { useContext, useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import Swal from "sweetalert2";
import { AuthContext } from "../providers/AuthProviders";
import { Link } from "react-router-dom";

const MyCampaign = () => {
    const { user } = useContext(AuthContext);
    const [userCampaigns, setUserCampaigns] = useState([]);

    useEffect(() => {
        fetch(`https://crowd-funding-server-pi.vercel.app/allCampaings/email/${user?.email}`)
            .then((res) => res.json())
            .then((data) => {
                setUserCampaigns(data);
            });
    }, [user?.email]);

    const handleDelete = (id) => {
        // console.log(id);
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`https://crowd-funding-server-pi.vercel.app/allCampaings/${id}`, {
                    method: "DELETE"
                })
                    .then(res => res.json())
                    .then(data => {
                        // console.log("delete is one", data);
                        if (data.deletedCount > 0) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Deleted! Your campaign has been deleted success",
                                icon: "success",
                                confirmButtonColor: "#14B8A6"
                            });
                            const remainingUsers = userCampaigns.filter(campaign => campaign._id !== id);
                            setUserCampaigns(remainingUsers);
                        }
                    })
                    .catch(error => {
                        console.error("Error deleting user:", error);
                        Swal.fire({
                            title: "Error!",
                            text: "Something went wrong, the equipment could not be deleted.",
                            icon: "error",
                            confirmButtonColor: "#EF4444",
                        });
                    });
            }
        });
    };

    return (
        <div className="max-w-6xl mx-auto my-10 px-4 md:px-6 lg:px-8">
            <Helmet>
                <title>MyCampaign | Crowd Funding</title>
            </Helmet>

            <h2 className="text-3xl font-bold mb-6 text-center">My Campaigns</h2>

            {/* Responsive Table */}
            <div className="overflow-x-auto">
                <table className="min-w-full bg-white border border-gray-300 rounded-lg">
                    <thead>
                        <tr className="bg-gray-100 text-left">
                            <th className="py-3 px-4 border-b">Sl No</th>
                            <th className="py-3 px-4 border-b">Title</th>
                            <th className="py-3 px-4 border-b">Campaign Type</th>
                            <th className="py-3 px-4 border-b">Deadline</th>
                            <th className="py-3 px-4 border-b">Amount</th>
                            <th className="py-3 px-4 border-b">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {userCampaigns.map((campaign, index) => (
                            <tr key={campaign._id}>
                                <td className="py-3 px-4 border-b">{index + 1}</td>
                                <td className="py-3 px-4 border-b">{campaign.title}</td>
                                <td className="py-3 px-4 border-b">{campaign.campaignType}</td>
                                <td className="py-3 px-4 border-b">{campaign.deadline}</td>
                                <td className="py-3 px-4 border-b">{campaign.amount}</td>
                                <td className="py-3 px-4 border-b flex gap-2">
                                    <Link to={`/updateCampaign/${campaign._id}`}>
                                        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                                            Update
                                        </button>
                                    </Link>
                                    <button
                                        onClick={() => handleDelete(campaign._id)}
                                        className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MyCampaign;
