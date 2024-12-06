

const MyCampaign = () => {
    return (
        <div className="max-w-6xl mx-auto my-10 px-4 md:px-6 lg:px-8">
        <h2 className="text-3xl font-bold mb-6 text-center">My Campaigns</h2>

        <table className="min-w-full table-auto bg-white border border-gray-300 rounded-lg">
            <thead>
                <tr className="bg-gray-100">
                    <th className="py-3 px-4 border-b text-left">Title</th>
                    <th className="py-3 px-4 border-b text-left">Description</th>
                    <th className="py-3 px-4 border-b text-left">Deadline</th>
                    <th className="py-3 px-4 border-b text-left">Actions</th>
                </tr>
            </thead>
            <tbody>
                
                    <tr>
                        <td className="py-3 px-4 border-b"></td>
                        <td className="py-3 px-4 border-b"></td>
                        <td className="py-3 px-4 border-b"></td>
                        <td className="py-3 px-4 border-b">
                            <button
                              
                                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                            >
                                Update
                            </button>
                            <button
                              
                                className="ml-4 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                            >
                                Delete
                            </button>
                        </td>
                    </tr>
              
            </tbody>
        </table>
    </div>

    );
};

export default MyCampaign;