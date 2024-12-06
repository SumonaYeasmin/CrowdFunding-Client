const Help = () => {
    return (
        // FAQ Section
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="text-center">
                <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900  mb-4">
                    Frequently Asked Questions
                </h2>
                <p className="mt-4 text-lg text-gray-600">
                    Have questions? We’ve got answers to help you get started!
                </p>
            </div>

            <div className="mt-8 space-y-6">
                {/* FAQ Item 1 */}
                <div className="collapse collapse-plus border-2 border-transparent bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-400 rounded-lg shadow-xl transition-transform transform hover:scale-105 duration-500">
                    <input type="checkbox" className="peer" />
                    <div className="collapse-title text-2xl font-semibold text-white">
                        How do I create a campaign?
                    </div>
                    <div className="collapse-content bg-white text-gray-700 rounded-b-lg p-4">
                        <p>
                            Simply click on "Add New Campaign," fill in the details, and submit. Your campaign will go live immediately.
                        </p>
                    </div>
                </div>

                {/* FAQ Item 2 */}
                <div className="collapse collapse-plus border-2 border-transparent bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-400 rounded-lg shadow-xl transition-transform transform hover:scale-105 duration-500">
                    <input type="checkbox" className="peer" />
                    <div className="collapse-title text-2xl font-semibold text-white">
                        Is my donation secure?
                    </div>
                    <div className="collapse-content bg-white text-gray-700 rounded-b-lg p-4">
                        <p>
                            Yes, we use secure payment gateways to ensure your transaction is safe and encrypted.
                        </p>
                    </div>
                </div>

                {/* FAQ Item 3 */}
                <div className="collapse collapse-plus border-2 border-transparent bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-400 rounded-lg shadow-xl transition-transform transform hover:scale-105 duration-500">
                    <input type="checkbox" className="peer" />
                    <div className="collapse-title text-2xl font-semibold text-white">
                        Can I donate anonymously?
                    </div>
                    <div className="collapse-content bg-white text-gray-700 rounded-b-lg p-4">
                        <p>
                            Yes, you have the option to hide your identity while donating to any campaign.
                        </p>
                    </div>
                </div>

                {/* FAQ Item 4 */}
                <div className="collapse collapse-plus border-2 border-transparent bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-400 rounded-lg shadow-xl transition-transform transform hover:scale-105 duration-500">
                    <input type="checkbox" className="peer" />
                    <div className="collapse-title text-2xl font-semibold text-white">
                        How do I withdraw funds?
                    </div>
                    <div className="collapse-content bg-white text-gray-700 rounded-b-lg p-4">
                        <p>
                            Once your campaign reaches its goal, you can request a withdrawal directly from your dashboard.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Help;
